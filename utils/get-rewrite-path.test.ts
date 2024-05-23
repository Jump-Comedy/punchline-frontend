import getRewritePath from "./get-rewrite-path";
const expect = require("chai").expect;
const root_domain = "jumpcomedy.com";
const non_root_domain = "tickets.jumpcomedy.com";

describe("get rewrite path", () => {
  describe("root domain is hostname", () => {
    it("main page on root domain", () => {
      expect(getRewritePath(root_domain, root_domain, "/")).to.be.equals(
        `/b/${root_domain}/`,
      );
    });
    it("core sub-page on root domain", () => {
      expect(getRewritePath(root_domain, root_domain, "/e/abc")).to.be.equals(
        `/b/${root_domain}/e/abc`,
      );
    });
    it("branded sub-page on root domain when brand slug is not domain", () => {
      expect(getRewritePath(root_domain, root_domain, "/b/abc")).to.be.equals(
        `/b/${root_domain}/b/abc`,
      );
    });
    it("branded sub-page on root domain when brand slug is a domain (index page)", () => {
      expect(
        getRewritePath(root_domain, root_domain, "/b/abc.com"),
      ).to.be.equals(`/b/abc.com/b/index`);
    });
    it("branded sub-page on root domain when brand slug is a domain (non-index page)", () => {
      expect(
        getRewritePath(root_domain, root_domain, "/b/abc.com/sub-page"),
      ).to.be.equals(`/b/abc.com/b/sub-page`);
    });
  });
  describe("non-root domain is hostname", () => {
    it("main page on non-root domain", () => {
      expect(getRewritePath(root_domain, non_root_domain, "/")).to.be.equals(
        `/b/${non_root_domain}/b/index`,
      );
    });
    it("core sub-pages on non-root domain", () => {
      const core_pages = ["/store/abc", "/store/cart", "/e/abc", "/join/"];
      for (const path of core_pages) {
        expect(getRewritePath(root_domain, non_root_domain, path)).to.be.equals(
          `/b/${non_root_domain}${path}`,
        );
      }
    });
    it("branded sub-page on non-root domain", () => {
      expect(
        getRewritePath(root_domain, non_root_domain, "/custom-page"),
      ).to.be.equals(`/b/${non_root_domain}/b/custom-page`);
    });
  });
});
