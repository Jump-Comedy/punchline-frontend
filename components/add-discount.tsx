import {useAddDiscountByProductIdMutation, useGetRegionsQuery} from "../store/apiSlice";
import {useAppDispatch} from "../store/store";
import {addError, addSuccess} from "../store/messages-slice";
import {Form, Formik} from "formik";
import {SelectInput} from "./forms/select-input";
import {TextInput} from "./forms/text-input";
import * as React from "react";

type AddDiscountProps = {
    productId: string
}
export function AddDiscount({productId}: AddDiscountProps) {
    const [addDiscountByProductId] = useAddDiscountByProductIdMutation()
    const {data: regions =[]} = useGetRegionsQuery()
    const dispatch = useAppDispatch()

    return <Formik initialValues={{}} onSubmit={async (values: any) => {
        try {
            values.rule.conditions = [ {operator: 'in', products: [productId]} ]
            values.rule.value = parseFloat(values.rule.value)
            if (regions.length === 1) {
                values.regions = [regions[0].id]
            }
            await addDiscountByProductId(values).unwrap()
            dispatch(addSuccess("Code added successfully"))
        } catch (e: any) {
            dispatch(addError(e.data.error))
        }
    }}>{props =>
        <Form>
            <div className={"flex  flex-wrap gap-2 bg-gray-200 p-4"}>
            {regions.length > 1 && <div className="form-control w-full max-w-xs">
                <SelectInput label="Select a Store" className="select select-bordered"
                             name="regions[0]" optionDisplayField="name"
                             optionValueField="id" defaultDisplay="Choose a Region"
                             options={regions}/>
            </div>}
            <div className="form-control max-w-xs">
                <TextInput label="Promo Code" name="code" type="text"
                           className="input input-bordered w-full md:w-64"/>
            </div>
            <div className="form-control max-w-xs">
                <TextInput label="Discount" name="rule.value" type="text"
                           className="input input-bordered w-full md:w-24 max-w-xs"/>
            </div>
            <div className="form-control max-w-xs">
                <SelectInput label="Select Type" className="select w-full md:w-36  select-bordered"
                             name="rule.type"
                             options={['fixed', 'percentage']}/>
            </div>
            <div className="form-control w-36 max-w-xs">
                <SelectInput label="Select Allocation" className="select w-full md:w-36  select-bordered"
                             name="rule.allocation"
                             options={['total', 'item']}/>
            </div>
            <div className="form-control w-auto max-w-xs pt-9">
                <input type={"submit"} className={"btn btn-primary"} value={"Create Promo Code"}/>
            </div>
            </div>

        </Form>}</Formik>
}