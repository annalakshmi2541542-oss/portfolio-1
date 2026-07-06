function Background() {
  return (
    <>
      {/* Main Background */}
      <div className="fixed inset-0 -z-50 bg-[#090B17]"></div>

      {/* Purple Glow */}
      <div className="fixed left-0 top-0 h-[500px] w-[500px] rounded-full bg-purple-700 opacity-20 blur-[150px] -z-40"></div>

      {/* Blue Glow */}
      <div className="fixed right-0 bottom-0 h-[500px] w-[500px] rounded-full bg-blue-700 opacity-20 blur-[180px] -z-40"></div>

      {/* Grid */}
      <div
        className="fixed inset-0 -z-30 opacity-10"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,.1) 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px",
        }}
      ></div>
    </>
  );
}

export default Background;