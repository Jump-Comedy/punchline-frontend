import {ReactElement} from 'react'
import {
    useGetVenueNotificationSettingsQuery,
    useGetVenueNotificationTypesQuery,
    useUpdateVenueSubscriptionMutation
} from "../../../store/apiSlice";
import {NextPageWithLayout} from "../../_app";
import StoreLayout from "../../../components/layout/store-layout";
import {VenueNotificationSubscription} from "../../../models/models";
import {addError} from "../../../store/messages-slice";
import {useAppDispatch} from "../../../store/store";
import {scrollToTop} from "../../../utils/scroll-to-top";
import {toast, ToastContainer} from "react-toastify";
import {toastOptions} from "../../../utils/toast-options";

const Page: NextPageWithLayout = () => {

    const {data: venueNotifications = []} = useGetVenueNotificationSettingsQuery()
    const {data: venueNotificationTypes = []} = useGetVenueNotificationTypesQuery()
    const [updateVenueSubscription] = useUpdateVenueSubscriptionMutation()
    const dispatch = useAppDispatch()
    const isSubscribed = (notificationTypeId: string, notificationSubscriptions: VenueNotificationSubscription[]): boolean => {
      return notificationSubscriptions.find( (item: any) => item.notificationType.id === notificationTypeId) !== undefined
    }

    const doUpdateVenueSubscription = async (venueId: string, notificationTypeId: string, subscribed: boolean) => {
        try {
            await updateVenueSubscription({venueId, notificationTypeId, subscribed}).unwrap()
            toast.success('Preferences updated', toastOptions);
        } catch (e: any) {
            dispatch(addError(e.data.error))
            scrollToTop()
        }
    }

    if (venueNotifications.length === 0 || venueNotificationTypes.length === 0) return <>No preferences to manage. Follow a club to receive notifications when new shows are added.</>
    return <div className={"grid grid-cols-1 max-w-md"}>
        <h1 className={"text-3xl mb-2"}>Notification Preferences</h1>
        <div className={"mb-6"}>
            You will be notified at the following times.
        </div>
        {venueNotifications.map( (item) => (
                <div key={item.id} className={"mb-6"}>
                <div className={"text-2xl"}>{item.venue.name}</div>
                {venueNotificationTypes.map( (vnt: any) => (
                    <div key={vnt.id} className="form-control">
                        <label className="label cursor-pointer">
                            <input onClick={e => doUpdateVenueSubscription(item.venue.id, vnt.id, (e.target as HTMLInputElement).checked)} type="checkbox" defaultChecked={isSubscribed(vnt.id, item.venue.notificationSubscriptions)} className=" checkbox-secondary checkbox" />
                            <span className="label-text">{vnt.description}</span>
                        </label>
                    </div>
                ))}
                </div>
        ))}
        <ToastContainer/>
        </div>
}

export default Page

Page.getLayout = function getLayout(page: ReactElement) {
    return <StoreLayout><div className="max-w-2xl mx-auto py-16 px-4 sm:py-24 sm:px-6 lg:max-w-7xl lg:px-8 lg:grid lg:grid-cols-2 lg:gap-x-8">{page}</div></StoreLayout>
}