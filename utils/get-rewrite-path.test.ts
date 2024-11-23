import getRewritePath from "./get-rewrite-path";
const expect = require("chai").expect;
const root_domain = "jumpcomedy.com";
const non_root_domain = "tickets.jumpcomedy.com";

describe("get rewrite path", () => {
  describe("root domain is hostname", () => {
    it("main page on root domain", () => {
      expect(getRewritePath(root_domain, root_domain, "/en-EN/")).to.be.equals(
        `/en-EN/b/${root_domain}/b/index`,
      );
    });
    it("index for root domain points to /", () => {
      expect(
        getRewritePath(root_domain, root_domain, "/en-EN/index"),
      ).to.be.equals(`/en-EN/b/${root_domain}/b/index`);
    });
    it("core sub-page on root domain", () => {
      expect(
        getRewritePath(root_domain, root_domain, "/en-EN/e/abc"),
      ).to.be.equals(`/en-EN/b/${root_domain}/e/abc`);
    });
    it("brand's index page on root domain", () => {
      expect(
        getRewritePath(root_domain, root_domain, "/en-EN/b/brand-slug"),
      ).to.be.equals(`/en-EN/b/brand-slug/b/index`);
    });
    it("brand's non-index sub-page on root domain", () => {
      expect(
        getRewritePath(
          root_domain,
          root_domain,
          "/en-EN/b/brand-slug/sub-page",
        ),
      ).to.be.equals(`/en-EN/b/brand-slug/b/sub-page`);
    });
    it("brand's non-index deep sub-page", () => {
      expect(
        getRewritePath(
          root_domain,
          root_domain,
          "/en-EN/b/brand-slug/sub-page/sub-sub-page",
        ),
      ).to.be.equals(`/en-EN/b/brand-slug/b/index?page=/sub-page/sub-sub-page`);
    });
    it(".well-known can be served using static files", () => {
      expect(
        getRewritePath(
          root_domain,
          root_domain,
          "/en-EN/.well-known/apple-developer-merchantid-domain-association",
        ),
      ).to.be.equals(
        `/domains/${root_domain}/.well-known/apple-developer-merchantid-domain-association`,
      );
    });
  });
  describe("non-root domain is hostname", () => {
    it("app.jumpblvd.com's admins section is redirected", () => {
      expect(
        getRewritePath(
          root_domain,
          "app.jumpblvd.com",
          "/en-EN/admin/dashboard",
        ),
      ).to.be.equals(`/en-EN/admin/dashboard`);
    });
    it("brand's index page on non-root domain", () => {
      expect(
        getRewritePath(root_domain, non_root_domain, "/en-EN/"),
      ).to.be.equals(`/en-EN/b/${non_root_domain}/b/index`);
    });
    it("core sub-pages on non-root domain", () => {
      const core_pages = [
        "/en-EN/store/abc",
        "/en-EN/store/cart",
        "/en-EN/e/abc",
        "/en-EN/join/",
      ];
      for (const path of core_pages) {
        const p = getRewritePath(root_domain, non_root_domain, path);
        expect(p).to.be.equals(
          `/en-EN/b/${non_root_domain}${path.substring(6)}`,
        );
      }
    });
    it("brand's sub-page on non-root domain", () => {
      expect(
        getRewritePath(root_domain, non_root_domain, "/en-EN/custom-page"),
      ).to.be.equals(`/en-EN/b/${non_root_domain}/b/custom-page`);
    });
    it(".well-known can be served using static files", () => {
      expect(
        getRewritePath(
          root_domain,
          non_root_domain,
          "/en-EN/.well-known/apple-developer-merchantid-domain-association",
        ),
      ).to.be.equals(
        `/domains/${non_root_domain}/.well-known/apple-developer-merchantid-domain-association`,
      );
    });
  });
  it("query parameters must pass through", () => {
    expect(
      getRewritePath(root_domain, non_root_domain, "/en-EN/?asdf=asdf"),
    ).to.be.equals(`/en-EN/b/${non_root_domain}/b/index/?asdf=asdf`);
  });
});
