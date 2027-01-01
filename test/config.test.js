import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { after, test } from "node:test";

const root = resolve(import.meta.dirname, "..");
const tsc = join(root, "node_modules/.bin/tsc");
// inside of the repository, so that the fixtures find `@types/node`
mkdirSync(join(root, ".tmp"), { recursive: true });
const directories = [];

after(() => directories.forEach(directory => rmSync(directory, { recursive: true })));

const compile = (config, code, file = "index.ts") => {
    const directory = mkdtempSync(join(root, ".tmp/"));
    directories.push(directory);
    writeFileSync(join(directory, "package.json"), '{ "type": "module" }');
    writeFileSync(
        join(directory, "tsconfig.json"),
        JSON.stringify({ extends: join(root, config), include: [file] })
    );
    writeFileSync(join(directory, file), code);

    const { status, stdout } = spawnSync(tsc, ["-p", directory], { encoding: "utf8" });

    return { directory, status, stdout };
};

for (const config of ["base.json", "node.json", "react.json", "next.json", "library.json"]) {
    test(`${config} compiles`, () => {
        const { status, stdout } = compile(config, "export const answer: number = 42;\n");

        assert.equal(status, 0, stdout);
    });
}

test("checks index access", () => {
    const { stdout } = compile(
        "base.json",
        "export const first = (list: string[]): string => list[0];\n"
    );

    assert.match(stdout, /TS2322/);
});

test("rejects syntax which Node.js cannot strip", () => {
    const { stdout } = compile("base.json", "export enum Color {\n    Red,\n}\n");

    assert.match(stdout, /TS1294/);
});

test("has no DOM outside of React", () => {
    const { stdout } = compile("node.json", "export const title = document.title;\n");

    assert.match(stdout, /TS2(304|584)/);
});

test("builds a library into its own dist directory", () => {
    const { directory, status, stdout } = compile("library.json", "export const a: number = 1;\n");

    assert.equal(status, 0, stdout);
    assert.equal(spawnSync("ls", [join(directory, "dist/index.d.ts")]).status, 0);
});
