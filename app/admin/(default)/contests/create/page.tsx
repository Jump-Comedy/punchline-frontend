"use client"
import ContestFormFields, {ContestValues} from "../../../../../components/contest-form-fields";
import {PageName} from "../../../../../components/page-name";
import {useCreateContestMutation} from "../../../../../store/apiSlice";
import {addError, addSuccess} from "../../../../../store/messages-slice";
import {scrollToTop} from "../../../../../utils/scroll-to-top";
import {useAppDispatch} from "../../../../../store/store";

export default function Page() {

    const dispatch = useAppDispatch()

    const [createContest] = useCreateContestMutation()

    const createContestHandler = async (values: ContestValues) => {
        try {
            await createContest(values).unwrap()
            dispatch(addSuccess("Successfully created contest."))
            scrollToTop()
        } catch (e: any) {
            dispatch(addError(e.data.error))
            scrollToTop()
        }
    }
    return <div><PageName title={"Create Contest"}/><ContestFormFields initialValues={ {
        accountId: "",
        name: "",
        gameId: "",
        mailingListId: "",
        winProbability: 10,
        prizeDescription: "",
        description: "",
        notSubscribedLostText: "",
        notSubscribedWonText: "",
        subscribedLostText: "",
        subscribedWonText: ""
    }
    } onSubmit={createContestHandler} submitButtonText={"Create Contest"} />
    </div>
}