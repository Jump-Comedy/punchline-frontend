export default function TableWrapper({children, skipPadding}: any) {
    return          <div className={`${skipPadding ? '' : 'mt-8'} flex flex-col`}>
                <div className="overflow-x-auto">
                    <table className="table divide-y divide-gray-300">{children}
                    </table>
                </div>
    </div>

}
