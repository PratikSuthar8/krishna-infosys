import {
  existsSync,
  readdirSync,
  readFileSync,
  statSync,
  writeFileSync,
} from "node:fs";

import {
  join,
  relative,
  resolve,
  sep,
} from "node:path";

const root = resolve("out");
const mappings = new Map();

function assert(condition, message) {
  if (!condition) {
    throw new Error(message);
  }
}

function isFile(path) {
  return existsSync(path) && statSync(path).isFile();
}

function display(path) {
  return relative(root, path)
    .split(sep)
    .join("/");
}

function discover(directory) {
  const entries = readdirSync(directory, {
    withFileTypes: true,
  });

  for (const entry of entries) {
    const path = join(directory, entry.name);

    if (entry.isSymbolicLink()) {
      continue;
    }

    if (entry.isDirectory()) {
      discover(path);
      continue;
    }

    if (
      !entry.isFile() ||
      !entry.name.endsWith(".txt")
    ) {
      continue;
    }

    const parts = relative(root, path).split(sep);

    for (let index = 0; index < parts.length - 1; index++) {
      const segment = parts[index];

      if (
        segment !== "__next" &&
        !segment.startsWith("__next.")
      ) {
        continue;
      }

      const parent = join(
        root,
        ...parts.slice(0, index)
      );

      // Only normalize files belonging to an actual
      // Next.js exported segment-cache directory.
      if (!isFile(join(parent, "__next._tree.txt"))) {
        continue;
      }

      const target = join(
        parent,
        parts.slice(index).join(".")
      );

      const data = readFileSync(path);

      assert(
        data.length > 0,
        `Empty RSC payload: ${display(path)}`
      );

      assert(
        target !== path,
        `Invalid alias: ${display(path)}`
      );

      if (mappings.has(target)) {
        const previous = mappings.get(target);

        assert(
          previous.data.equals(data),
          `Conflicting sources: ${display(target)}`
        );
      } else {
        mappings.set(target, {
          source: path,
          data,
        });
      }

      break;
    }
  }
}

function normalize() {
  assert(
    existsSync(root) && statSync(root).isDirectory(),
    "Production export directory is missing."
  );

  assert(
    isFile(join(root, "index.html")),
    "Production index.html is missing."
  );

  console.log("");
  console.log("============================================");
  console.log("KI STATIC EXPORT RSC NORMALIZATION");
  console.log("============================================");

  discover(root);

  // Validate every existing destination before
  // creating any new alias.
  for (const [target, { data }] of mappings) {
    if (!existsSync(target)) {
      continue;
    }

    assert(
      isFile(target),
      `Invalid destination: ${display(target)}`
    );

    assert(
      readFileSync(target).equals(data),
      `Conflicting payload: ${display(target)}`
    );
  }

  let created = 0;
  let existing = 0;

  for (const [target, { source, data }] of mappings) {
    if (existsSync(target)) {
      existing++;
      continue;
    }

    // Exclusive creation: never overwrite a payload.
    writeFileSync(target, data, { flag: "wx" });

    console.log(
      `CREATED: ${display(target)}`
    );

    assert(
      readFileSync(target).equals(readFileSync(source)),
      `Alias verification failed: ${display(target)}`
    );

    created++;
  }

  console.log("");
  console.log(`Nested segment files: ${mappings.size}`);
  console.log(`New aliases created: ${created}`);
  console.log(`Existing valid aliases: ${existing}`);

  if (mappings.size === 0) {
    console.log(
      "INFO: No nested RSC files require normalization."
    );
  }

  console.log("PASS: No existing payloads overwritten");
  console.log("PASS: Original exported files preserved");
  console.log("PASS: RSC normalization completed");
  console.log("============================================");
}

try {
  normalize();
} catch (error) {
  console.error(
    "RSC NORMALIZATION FAILED:",
    error instanceof Error ? error.message : error
  );

  process.exitCode = 1;
}
