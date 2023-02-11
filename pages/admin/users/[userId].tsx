import {Form, Formik} from "formik";
import {addError, addSuccess} from "../../../store/messages-slice";
import * as React from "react";
import {
    useGetProductsQuery,
    useGetVenuesQuery,
    useLazyGetAdminUserWithPermissionsQuery, useUpdateAdminUserMutation
} from "../../../store/apiSlice";
import {useAppDispatch} from "../../../store/store";
import {CheckboxInput} from "../../../components/forms/checkbox-input";
import {ReactElement, useEffect, useState} from "react";
import {useRouter} from "next/router";
import {AdminUser} from "../../../models/models";
import {NextPageWithLayout} from "../../_app";
import AdminLayout from "../../../components/layout/admin-layout";

const Page: NextPageWithLayout = () => {
    const router = useRouter()
    const {userId} = router.query
    const dispatch = useAppDispatch()
    const [updateAdminUser] = useUpdateAdminUserMutation()
    const [getAdminUserWithPermissions] = useLazyGetAdminUserWithPermissionsQuery();
    const {data: venues = []} = useGetVenuesQuery();
    const {data: products = []} = useGetProductsQuery();
    const [adminUser, setAdminUser] = useState<AdminUser>()

    useEffect(() => {
        if (!userId) return;

        const load = async () => {
            const user = await getAdminUserWithPermissions(userId as string)
            setAdminUser(user.data)
        }
        load()
    }, [userId] )

    return <>{adminUser && <><h3 className={"mb-6"}>Editing {adminUser.user?.email}</h3>  <Formik initialValues={{
            id: adminUser.user?.id as string,
            productIds: adminUser.productIds,
            venueIds: adminUser.venueIds
        }
        } onSubmit={async (values) => {
            try {
               await updateAdminUser(values).unwrap()
                dispatch(addSuccess("User successfully updated"))
            } catch (e: any) {
                dispatch(addError(e.data.error.errors))
            }
        }}>{props =>
            <Form>
                <div className="mb-6">
                    <div className="grid grid-cols-2 gap-8">
                        <div>
                            <h3>Venues</h3>
                            {venues.map(v => (
                                <div key={v.id} className="form-control">
                                    <CheckboxInput label={v.name} defaultChecked={adminUser.venueIds.includes(v.id)} name="venueIds" value={v.id} />
                                </div>
                            ))}
                        </div>
                        <div>
                            <h3>Events</h3>
                            {products.map(p => (
                                <div key={p.original.id} className="form-control">
                                    <CheckboxInput label={p.original.title}  defaultChecked={adminUser.productIds.includes(p.original.id)} name="productIds" value={p.original.id} />
                                </div>
                            ))}
                        </div>
                    </div>

                </div>
                <div className="mb-6">
                    <div className="mb-6">
                        <button className="btn btn-active" type="submit">Save User</button>
                    </div>
                </div>
            </Form>}
        </Formik></>}</>


}

export default Page

Page.getLayout = function getLayout(page: ReactElement) {
    return (
        <AdminLayout pageName={"Edit User"}>
            {page}
        </AdminLayout>
    )
}