interface Props {
  customer: any;
}

export default function CustomerMeetings({
  customer,
}: Props) {
  const meetingDate = customer?.meetingDate
    ? new Date(customer.meetingDate)
    : null;

  return (
    <div className="border rounded-xl bg-white shadow-sm p-6">

      <h2 className="text-xl font-bold">
        Upcoming Meeting
      </h2>

      {meetingDate ? (
        <>
          <div className="mt-6 space-y-3">

            <div className="flex justify-between">

              <span className="text-gray-500">
                Date
              </span>

              <span className="font-semibold">
                {meetingDate.toLocaleDateString()}
              </span>

            </div>

            <div className="flex justify-between">

              <span className="text-gray-500">
                Time
              </span>

              <span className="font-semibold">
                {meetingDate.toLocaleTimeString([], {
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </span>

            </div>

            <div className="flex justify-between">

              <span className="text-gray-500">
                Status
              </span>

              <span className="text-green-600 font-semibold">
                Scheduled
              </span>

            </div>

          </div>

          <button
            className="w-full mt-8 bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl transition"
          >
            🎥 Join Meeting
          </button>
        </>
      ) : (
        <div className="mt-8 text-center text-gray-500">

          <p>
            No meeting has been scheduled yet.
          </p>

          <button
            className="mt-6 bg-gray-200 px-5 py-3 rounded-xl hover:bg-gray-300 transition"
          >
            Request Meeting
          </button>

        </div>
      )}

    </div>
  );
}