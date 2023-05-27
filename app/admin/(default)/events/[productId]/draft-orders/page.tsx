"use client"
import * as React from "react";
import {useEffect, useState} from "react";
import {isProduct} from "../../../../../../guards/isProduct";
import {
    useCreateDraftOrderInviteMutation,
    useLazyGetProductQuery,
    useLazyGetProductVariantQuery
} from "../../../../../../store/apiSlice";
import {Product} from "../../../../../../models/models";
import {getVariantShowtimeOnly} from "../../../../../../components/variant-info";
import {Form, Formik} from "formik";
import {TextInput} from "../../../../../../components/forms/text-input";
import Button from "../../../../../../components/forms/button";
import {CheckboxInput} from "../../../../../../components/forms/checkbox-input";
import {PageName} from "../../../../../../components/page-name";
import {addError} from "../../../../../../store/messages-slice";
import {useAppDispatch} from "../../../../../../store/store";

export type CreateLinkValues = {
    maxTicketsPerShowPerEmail: number
    variantIds: string[]
    regionId: string
}
export default function Page({params}: any) {
    const [createDraftOrderInvite] = useCreateDraftOrderInviteMutation();
    const [code, setCode] = useState<string>()
    const dispatch = useAppDispatch()

    const [getProduct] = useLazyGetProductQuery()
    const [product, setProduct] = useState<Product>()
    const [initialValues, setInitialValues] = useState<CreateLinkValues>({
        maxTicketsPerShowPerEmail: 4,
        variantIds: [],
        regionId: ""
    })


    const createLink = async (values: CreateLinkValues) => {
        try {
            const result = await createDraftOrderInvite(values).unwrap();
            setCode(result.code)
        } catch (e: any) {
            dispatch(addError(e.data.error))
        }
    }

    useEffect(() => {
        const load = async () => {
            const product = (await getProduct(params.productId)).data
            if (isProduct(product)) {
                setProduct(product)
            }
        }
        load()
    }, [])


    if (!product) return <div>Loading...</div>

    return <div>
        <PageName title={`Create Purchase Invites for ${product.title}`}/>

        <Formik initialValues={initialValues} onSubmit={createLink}>{props =>
            <Form>
                <div className="flex flex-col gap-x-6 gap-y-4 max-w-xs">
                    <div className={"flex flex-col"}>
                        <div className={"block text-sm font-medium leading-6 text-gray-900"}>Which showtimes should this apply to?</div>
                        <div>{product.variants.map((v) =>
                            <CheckboxInput value={v.id} label={getVariantShowtimeOnly(v)} key={v.id} name={`variantIds`} />
                        )}</div>
                    </div>
                <TextInput label={"Maximum Tickets per Email"} name={"maxTicketsPerShowPerEmail"}/>
                <Button type={"submit"}>Create Link</Button>
                </div>
            </Form>}
        </Formik>
        {code && <div className={"mt-4"}><Formik initialValues={{
            url: `${window.location.protocol}//${window.location.hostname}/store/claim-tickets/${encodeURIComponent(code)}`
        }} onSubmit={() => {}}><Form>
            <TextInput name={"url"} onClick={(e: any) => e.target.select()}/>
        </Form></Formik></div>}
    </div>
}