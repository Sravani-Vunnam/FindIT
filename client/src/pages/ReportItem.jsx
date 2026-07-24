import ReportForm from "../components/report/ReportForm";

function ReportItem() {
  return (
    <div className="min-h-screen bg-slate-50 py-10 px-4">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl font-bold text-slate-800">
          Report an Item
        </h1>

        <p className="mt-2 text-slate-600">
          Help others by reporting a lost or found item.
        </p>

        <div className="mt-8 bg-white rounded-xl shadow-sm border border-slate-200 p-8">
          <ReportForm />
        </div>
      </div>
    </div>
  );
}

export default ReportItem;