import { exec } from "child_process";

const proc = exec("n8n start");

proc.stdout.pipe(process.stdout);
proc.stderr.pipe(process.stderr);

proc.on("exit", code => {
  console.log("n8n exited with code", code);
});
