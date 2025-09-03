function totalPages(total: number, limit: number) { return Math.max(1, Math.ceil(total/limit)); }
test("totalPages works", () => {
  expect(totalPages(0, 10)).toBe(1);
  expect(totalPages(1, 10)).toBe(1);
  expect(totalPages(20, 10)).toBe(2);
  expect(totalPages(21, 10)).toBe(3);
});
