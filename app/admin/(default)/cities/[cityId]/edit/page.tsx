"use client"
import * as React from 'react';
import {useEffect, useState} from 'react';

import Head from "next/head";
import Link from "next/link";
import {useLazyGetCityQuery, useUpdateCityMutation} from "../../../../../../store/apiSlice";
import {CityFormFields, CityValues} from "../../../../../../components/city-form-fields";
import {City} from "../../../../../../models/models";
import {isCity} from "../../../../../../guards/isCity";
import {validateImage} from "../../../../../../utils/validate-image";
import {useAppDispatch} from "../../../../../../store/store";
import {addError, addSuccess} from "../../../../../../store/messages-slice";
import {scrollToTop} from "../../../../../../utils/scroll-to-top";
import {useMedusa} from "../../../../../../hooks/medusa";

export default function Page({params}: any) {
    const [updateCity] = useUpdateCityMutation();
    const [getCity] = useLazyGetCityQuery()
    const dispatch = useAppDispatch();
    const [initialValues, setInitialValues] = useState<CityValues>()
    const {medusa} = useMedusa();


    const submit = async (values: CityValues) => {
        try {
            if ( !(await validateImage(dispatch, medusa, values)) ) return
            const updated = await updateCity(values).unwrap()
            setInitialValues(cityToInitialValues(updated))
            dispatch(addSuccess("City successfully updated"))
        } catch (e: any) {
            dispatch(addError(e.data.error))
        }
        scrollToTop()
    }

    useEffect(() => {
        if (!params.cityId) return;
        const load = async () => {
            const result = (await getCity(params.cityId)).data
            if (isCity(result)) {
                setInitialValues(cityToInitialValues(result))
            }
        }
        load()
    }, [params.cityId, getCity])

    const cityToInitialValues = (city: City): CityValues => {
        return {
            id: city.id,
            name: city.name,
            slug: city.slug,
            thumbnail: city.thumbnail
        }
    }
    if (!initialValues) return <>Loading...</>
    return <>
        <Head>
            <title>Edit City</title>
        </Head>
        <div className="text-sm breadcrumbs">
            <ul>
                <li><Link href={"/admin/cities"}>Manage Cities</Link></li>
                <li>Edit {initialValues.name}</li>
            </ul>
        </div>
        <CityFormFields initialValues={initialValues as CityValues} submitButtonText={"Update City"} onSubmit={submit}/>
    </>
}