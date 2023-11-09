import ActionCard, {BrandColor} from "./action-card";

export default function SignUp() {
    return <>
        <div className={"p-4 m-auto max-w-2xl flex gap-x-6"}>
            <ActionCard headline={"Customer"}
                        headlineColor={BrandColor.RED}
                        subtitle={'You buy tickets to comedy shows.'}
                        actionLink={`${process.env.NEXT_PUBLIC_MEDUSA_BASE_URL}/mct/signup/customer`}
                        actionText={"Create Account"}/>

            <ActionCard headline={"Admin"}
                        headlineColor={BrandColor.BLACK}
                        subtitle={'You create and manage shows.'}
                        actionLink={`${process.env.NEXT_PUBLIC_MEDUSA_BASE_URL}/mct/signup/admin`}
                        actionText={"Create Account"}/>
        </div>

    </>
}