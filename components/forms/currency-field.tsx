import {useGetCurrenciesQuery} from "../../store/apiSlice";
import {SelectInput} from "./select-input";
import * as React from "react";

export default function CurrencyField({name = "currencyCode"}: {name?: string}) {
    const {data: currencies = []} = useGetCurrenciesQuery()

    if (!currencies) return <></>
    return  <SelectInput
        label={"Currency"}
        name={name} optionDisplayField="name"
        optionValueField="code"
        defaultDisplay="Choose Currency" options={currencies}/>

}