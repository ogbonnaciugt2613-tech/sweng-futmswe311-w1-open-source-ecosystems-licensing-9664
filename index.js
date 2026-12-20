// SPDX-License-Identifier: Apache-2.0
/** SWENG LAB starter. */

function greet(name) {
  return `Welcome to SWENG LAB, ${name}!`;
}

function main() {
  console.log(greet("SWENG LAB"));
  console.log("Start coding your solution here.");
}

module.exports = { greet };

if (require.main === module) {
  main();
}
