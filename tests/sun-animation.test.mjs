import assert from "node:assert/strict";
import { test } from "node:test";
import * as animation from "../src/components/sun/sunAnimation.ts";

test("clicks cycle through laughs and a smirk", () => {
  assert.deepEqual([0, 1, 2, 3].map((click) => animation.clickExpression(click)), [
    "laugh", "wideLaugh", "smirk", "laugh",
  ]);
});

test("an explicit laugh survives scrolling and inactivity until it ends", () => {
  assert.equal(animation.reactionWins("laugh", "scroll"), false);
  assert.equal(animation.reactionWins("wideLaugh", "idle"), false);
  assert.equal(animation.reactionWins("laugh", "click"), true);
  assert.equal(animation.reactionWins("smirk", "scroll"), true);
});

test("Julie's pose triggers a laugh and speech triggers a sideways glance", () => {
  assert.equal(animation.julieExpression("pose"), "wideLaugh");
  assert.equal(animation.julieExpression("speak"), "julie");
});

test("gaze stays inside the eye at any pointer distance", () => {
  assert.deepEqual(animation.gazeFromOffset(0, 0), { x: 0, y: 0 });
  assert.deepEqual(animation.gazeFromOffset(1000, -1000), { x: 7, y: -4 });
  assert.deepEqual(animation.gazeFromOffset(-1000, 1000), { x: -7, y: 4 });
});

test("local clock changes mood at the four six-hour boundaries", () => {
  for (const [hour, expected] of [[0,"sleeping"],[5,"sleeping"],[6,"morning"],[11,"morning"],[12,"afternoon"],[17,"afternoon"],[18,"tired"],[23,"tired"]]) {
    assert.equal(animation.periodAt(hour), expected);
  }
});

test("sleep and tiredness override the daytime click cycle", () => {
  assert.equal(animation.timedClick("sleeping", 1), "grumble");
  assert.equal(animation.timedClick("tired", 1), "yawning");
  assert.equal(animation.timedClick("afternoon", 1), "wideLaugh");
});
