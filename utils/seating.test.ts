import {cartNeedsSeatsSelected, getNumSeatsNeedingToBeSelected, getSelectedSeats} from "./seating";
import {Cart} from "@medusajs/medusa";
const chai = require('chai')
const expect = chai.expect
describe('seating.ts', () => {
    describe('getNumSeatsNeedingToBeSelected', () => {
        it('no seats when bare cart with no context', () => {
            expect(getNumSeatsNeedingToBeSelected({} as Cart, "var")).to.equal(0)
        })
        it('no seats when cart with no context.seating', () => {
            expect(getNumSeatsNeedingToBeSelected({context: {}} as Cart, "var")).to.equal(0)
        })
        it('no seats when variant does not match', () => {
            expect(getNumSeatsNeedingToBeSelected({
                context: {
                    seating: {
                        variantSeating: [{
                            variantId: "vid",
                            seatSelectionsRequired: 5,
                            seatSelections: []
                        }]
                    }
                }
            } as unknown as Cart, "vid2")).to.equal(0)
        })
        it('gets seating when variant exists', () => {
            expect(getNumSeatsNeedingToBeSelected({
                context: {
                    seating: {
                        variantSeating: [{
                            variantId: "vid",
                            seatSelectionsRequired: 5,
                            seatSelections: []
                        }]
                    }
                }
            } as unknown as Cart, "vid")).to.equal(5)
        })
        it('gets seating when variant exists and multiple variants in context', () => {
            expect(getNumSeatsNeedingToBeSelected({
                context: {
                    seating: {
                        variantSeating: [
                            {
                                variantId: "vid",
                                seatSelectionsRequired: 5,
                                seatSelections: []
                            },
                            {
                                variantId: "vid2",
                                seatSelectionsRequired: 6,
                                seatSelections: []
                            }]
                    }
                }
            } as unknown as Cart, "vid2")).to.equal(6)
        })
    })
    describe('cartNeedsSeatsSelected', () => {
        it('if bare cart then nothing needs to be selected', () => {
            expect(cartNeedsSeatsSelected({} as Cart)).to.equal(false)
        })
        it('if car.context is empty then nothing needs to be selected', () => {
            expect(cartNeedsSeatsSelected({context: {}} as Cart)).to.equal(false)
        })
        it('if car.context.seating is empty then nothing needs to be selected', () => {
            expect(cartNeedsSeatsSelected({context: {seating: {}}} as unknown as Cart)).to.equal(false)
        })
        it("return true if no seats have been selected", () => {
            expect(cartNeedsSeatsSelected({
                context: {
                    seating: {
                        variantSeating: [{
                            variantId: "vid",
                            seatSelectionsRequired: 1,
                            seatSelections: []
                        }]
                    }
                }
            } as unknown as Cart)).to.equal(true)

        })
        it("return true if some seats have been selected", () => {
            expect(cartNeedsSeatsSelected({
                context: {
                    seating: {
                        variantSeating: [{
                            variantId: "vid",
                            seatSelectionsRequired: 2,
                            seatSelections: [{}]
                        }]
                    }
                }
            } as unknown as Cart)).to.equal(true)

        })
        it("return false if all seats have been selected", () => {
            expect(cartNeedsSeatsSelected({
                context: {
                    seating: {
                        variantSeating: [{
                            variantId: "vid",
                            seatSelectionsRequired: 2,
                            seatSelections: [{}, {}]
                        }]
                    }
                }
            } as unknown as Cart)).to.equal(false)

        })
    })
    describe('getSelectedSeats', () => {
        it('two seats are selected', () => {
            expect(getSelectedSeats({
                context: {
                    seating: {
                        variantSeating: [{
                            variantId: "vid",
                            seatSelectionsRequired: 2,
                            seatSelections: [{seatNumber: "A"}, {seatNumber: "B"}]
                        }]
                    }
                }
            } as unknown as Cart, 'vid')).to.deep.equal(["A", "B"])
        })

        it('variant does not have seating', () => {
            expect(getSelectedSeats({
                context: {
                    seating: {
                        variantSeating: [{
                            variantId: "vid",
                            seatSelectionsRequired: 2,
                            seatSelections: [{seatNumber: "A"}, {seatNumber: "B"}]
                        }]
                    }
                }
            } as unknown as Cart, 'newvariant')).to.deep.equal([])
        })

        it('variant has incomplete seats', () => {
            expect(getSelectedSeats({
                context: {
                    seating: {
                        variantSeating: [{
                            variantId: "vid",
                            seatSelectionsRequired: 3,
                            seatSelections: [{seatNumber: "A"}, {seatNumber: "B"}]
                        }]
                    }
                }
            } as unknown as Cart, 'newvariant')).to.deep.equal([])
        })

        it('no seating at all exists', () => {
            expect(getSelectedSeats({
                context: {
                    seating: {
                    }
                }
            } as unknown as Cart, 'newvariant')).to.deep.equal([])
        })
    })

})
