import StatsCards from "../components/StatsCards"

const Overview = ({ sales, products, startDate, endDate, statsLabel }) => {

  return (
    <>
      <h2>Overview</h2>

      <StatsCards
      sales={sales}
      products={products}
      startDate={startDate}
      endDate={endDate}
      statsLabel={statsLabel}
    />
    </>
  )

}

export default Overview