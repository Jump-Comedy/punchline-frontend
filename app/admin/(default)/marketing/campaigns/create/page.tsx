"use client"
import {PageName} from "../../../../../../components/page-name";
import {Form, Formik} from "formik";
import {TextInput} from "../../../../../../components/forms/text-input";
import {SelectInput} from "../../../../../../components/forms/select-input";
import * as React from "react";
import {useGetMailingListsQuery} from "../../../../../../store/apiSlice";
import {useMemo, useState} from "react";
import Button from "../../../../../../components/forms/button";
import 'react-quill/dist/quill.snow.css';
import dynamic from "next/dynamic";

export default function Page() {

    const {data: mailingLists, isLoading: isLoadingMailingLists} = useGetMailingListsQuery()
    const [value, setValue] = useState('');
    const ReactQuill = useMemo(() => dynamic(() => import('react-quill'), { ssr: false }),[]);


    if (isLoadingMailingLists) return <div>Loading...</div>
    return <div>
        <PageName title={"Create Campaign"}/>

        <Formik enableReinitialize={true} initialValues={ { html: '' } } onSubmit={ (values) => {
            console.log("values is ", value)
        } }>{props => <Form>
            <div className={"flex flex-col gap-y-4"}>
                <div>Here it is: {props.values.html}</div>

                <SelectInput label={"Status"} name={"status"} options={["published", "draft"]}/>
                <SelectInput label={"List"} name={"mailingListId"} options={mailingLists} optionValueField="id"
                             optionDisplayField={(o: any) => o.providerList.name }/>
                <TextInput label={"Name"} name={"name"}/>
                <TextInput label={"Subject"} name={"subject"}/>
                <ReactQuill theme="snow" value={value} onChange={setValue} />
                <Button type={"submit"}>Save</Button>

            </div>

        </Form>}</Formik>


    </div>
}