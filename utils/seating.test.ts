import {cartNeedsSeatsSelected, getNumSeatsNeedingToBeSelected} from "./seating";
import {Cart} from "@medusajs/medusa";

describe('seating.ts', () => {
    describe('getNumSeatsNeedingToBeSelected', () => {
        it('no seats when bare cart with no context', () => {
            expect(getNumSeatsNeedingToBeSelected({} as Cart, "var")).toEqual(0)
        })
        it('no seats when cart with no context.seating', () => {
            expect(getNumSeatsNeedingToBeSelected({context: {}} as Cart, "var")).toEqual(0)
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
            } as unknown as Cart, "vid2")).toEqual(0)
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
            } as unknown as Cart, "vid")).toEqual(5)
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
            } as unknown as Cart, "vid2")).toEqual(6)
        })
    })
    describe('cartNeedsSeatsSelected', () => {
        it('if bare cart then nothing needs to be selected', () => {
            expect(cartNeedsSeatsSelected({} as Cart)).toEqual(false)
        })
        it('if car.context is empty then nothing needs to be selected', () => {
            expect(cartNeedsSeatsSelected({context: {}} as Cart)).toEqual(false)
        })
        it('if car.context.seating is empty then nothing needs to be selected', () => {
            expect(cartNeedsSeatsSelected({context: {seating: {}}} as unknown as Cart)).toEqual(false)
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
            } as unknown as Cart)).toEqual(true)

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
            } as unknown as Cart)).toEqual(true)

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
            } as unknown as Cart)).toEqual(false)

        })
    })
})