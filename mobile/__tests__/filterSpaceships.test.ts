import { filterSpaceships } from "../src/utils/filterSpaceships";

const ships = [
  { id: 1, name: "A", description: "x", faction: "Rebels" },
  { id: 2, name: "B", description: "x", faction: "Empire" },
];

test("cuando faction es All retorna todo", () => {
  expect(filterSpaceships(ships as any, "All")).toHaveLength(2);
});

test("filtra por facción", () => {
  const res = filterSpaceships(ships as any, "Empire");
  expect(res).toHaveLength(1);
  expect(res[0].name).toBe("B");
});
