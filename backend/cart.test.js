// ✅ MOCK FIRST (before requiring controller)
jest.mock("./models/userModel", () => ({
  findById: jest.fn(),
  findByIdAndUpdate: jest.fn()
}));

const { addToCart } = require("./controllers/cartController");
const userModel = require("./models/userModel");

describe("White-box testing: addToCart()", () => {

  test("Path 1: item not present in cart", async () => {
    const req = {
      body: { userId: "1", itemId: "item1" }
    };

    const res = {
      json: jest.fn()
    };

    userModel.findById.mockResolvedValue({
      cartData: {}
    });

    userModel.findByIdAndUpdate.mockResolvedValue(true);

    await addToCart(req, res);

    expect(res.json).toHaveBeenCalledWith({
      success: true,
      message: "Added To Cart"
    });
  });

});
