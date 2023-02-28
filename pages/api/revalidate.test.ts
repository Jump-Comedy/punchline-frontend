import revalidatePaths from "./revalidate";
const sinon = require("sinon");
const expect = require('chai').expect
const token = "myToken"

describe('revalidate', () => {
    let req: any, res: any, json: any, send: any, revalidate: any
    beforeEach(() => {
        const OLD_ENV = process.env
        process.env = { ...OLD_ENV, ...{ISR_REVALIDATE_TOKEN: token}}

        json = sinon.fake()
        send = sinon.fake()
        revalidate = sinon.fake()
        req = {body: {}}
        res = {json: json, status: sinon.fake.returns({send, json}), revalidate}

    })
    afterEach(() => {
        sinon.restore()
    })
    it('revalidates all paths if token matches', async () => {
        req.body = { paths: ["/a", "/b", "/c"], token }
        await revalidatePaths(req, res)
        expect(revalidate.callCount).to.be.equals(3)
        expect(revalidate.getCall(0).firstArg).to.be.equals("/a")
        expect(revalidate.getCall(1).firstArg).to.be.equals("/b")
        expect(revalidate.getCall(2).firstArg).to.be.equals("/c")
        expect(json.callCount).to.be.equals(1)
        expect(json.firstCall.firstArg.revalidated).to.be.true
    })
    it('if token does not match, return 401', async () => {
        req.body = { paths: ["/a", "/b", "/c"], token: "does not match" }
        await revalidatePaths(req, res)
        expect(revalidate.callCount).to.be.equals(0)
        expect(res.status.callCount).to.be.equals(1)
        expect(res.status.firstArg).to.be.equals(401)
    })
    it('if revalidate fails on all paths, indicate in response', async () => {
        req.body = { paths: ["/a", "/b", "/c"], token }
        res.revalidate = sinon.fake.rejects("error")
        await revalidatePaths(req, res)
        expect(res.revalidate.callCount).to.be.equals(3)
        expect(json.callCount).to.be.equals(1)
        expect(json.firstCall.firstArg.revalidated).to.be.false
    })
    it('if paths is a string, validate it', async () => {
        req.body = { paths: "/a", token }
        await revalidatePaths(req, res)
        expect(revalidate.firstCall.firstArg).to.be.equals("/a")
        expect(res.revalidate.callCount).to.be.equals(1)
        expect(json.callCount).to.be.equals(1)
        expect(json.firstCall.firstArg.revalidated).to.be.true
    })
})