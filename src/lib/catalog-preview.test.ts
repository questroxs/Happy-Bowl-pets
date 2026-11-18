import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { getProduct } from "./catalog.ts";
import { canPurchase, previewOne } from "./catalog-preview.ts";

describe("vercel preview catalog", () => {
  it("reprices without changing the public product", () => {
    const publicProduct = getProduct("lounge-cot-beige");
    const preview = previewOne("lounge-cot-beige");
    assert.equal(publicProduct?.price, 109.99);
    assert.equal(preview?.price, 138.99);
  });

  it("sells the joint chews instead of marking them coming soon", () => {
    const chew = previewOne("joint-muscle-chew");
    assert.equal(chew?.stock, "in_stock");
    assert.equal(canPurchase(chew!), true);
    assert.equal(chew?.price, 38.99);
    assert.match(chew?.description ?? "", /30 chews/);
  });

  it("swaps in the water bottle and keeps it featured", () => {
    const bowl = previewOne("dog-water-bottle-food-container");
    assert.equal(bowl?.name, "2-in-1 Dog Water Bottle & Food Container");
    assert.equal(bowl?.price, 18.99);
    assert.equal(bowl?.featured, true);
    assert.equal(bowl?.image, "/products/dog-water-bottle.jpg");
  });

  it("renames the snowman listing to the hoodie that ships", () => {
    const hoodie = previewOne("snowman-hoodie");
    assert.equal(hoodie?.name, "LED Halloween Hoodie");
    assert.equal(hoodie?.price, 38.99);
  });
});

describe("part 2 replacements", () => {
  const expected: Record<string, number> = {
    "caledon-chewy-chicken-sticks-4pk": 73.99,
    "inaba-churu-chicken-8pk": 47.99,
    "pet-life-paci-plush-puppy-toy": 35.99,
    "vevor-rolling-pet-carrier-grey": 76.99,
    "yegbong-shampoo-conditioner-100ml": 18.99,
    "welsdom-joint-muscle-liquid-120ml": 49.99,
    "pet-life-moo-cifier-puppy-toy": 35.99,
  };
  for (const [slug, price] of Object.entries(expected)) {
    it(`sells ${slug} at ${price}`, () => {
      const product = previewOne(slug);
      assert.equal(product?.price, price);
      assert.equal(product?.stock, "in_stock");
      assert.match(product?.image ?? "", /^https:\/\/image\.crov\.com\//);
    });
  }
});
