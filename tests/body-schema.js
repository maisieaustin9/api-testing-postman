const schema = {
  type: "object",
  required: ["id", "name"],
  properties: { id: { type: "number" }, name: { type: "string" } }
};
pm.test("Body matches schema", () => {
  pm.response.to.have.jsonSchema(schema);
});
