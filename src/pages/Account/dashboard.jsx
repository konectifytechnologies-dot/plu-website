import DashboardSummaryCards from "@/components/Layouts/TopBanner";
import RecentLandlords from "@/Features/Landlords/RecentLandlords";
import RecentProperties from "@/Features/Property/RecentProperties";

export default function Dashboard() {

    return (
        <>
            <section>
                <DashboardSummaryCards />
                <br />
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-2">
                    <div className="rounded-[22px] border border-slate-100 bg-white p-5 shadow-[0_4px_24px_rgba(7,29,43,0.035)]">
                        <RecentProperties />
                    </div>
                    <div className="rounded-[22px] border border-slate-100 bg-white p-5 shadow-[0_4px_24px_rgba(7,29,43,0.035)]">
                        <RecentLandlords />
                    </div>
                </div>
            </section>
        </>
    )
}

