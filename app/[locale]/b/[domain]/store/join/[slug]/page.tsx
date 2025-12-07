import { get } from "@utils/fetch";
import MailingListSignUp from "@components/mailing-list-sign-up";

export default async function Page(props: any) {
  const params = await props.params;
  const list = await getData(params.slug);
  return (
    <div>
      <div className="flex min-h-full flex-col justify-center px-6 py-12 lg:px-8">
        <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-sm flex flex-col gap-8">
          <MailingListSignUp
            mailingListId={list.id}
            mailingListName={list.name}
          />
        </div>
      </div>
    </div>
  );
}

async function getData(slug: string): Promise<{ name: string; id: string }> {
  return get(`/store/mailing-lists/slug/${slug}`);
}
