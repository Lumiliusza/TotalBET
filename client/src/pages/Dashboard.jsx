function Dashboard() {
  return (
    <div style={{ padding: '40px' }}>
      <h1 style={{ color: '#d8ad58', fontSize: '36px' }}>
        Witaj w Royal Bet!
      </h1>

      <p style={{ color: '#aaa', marginTop: '10px' }}>
        Twoje wirtualne centrum rozrywki.
      </p>

      <div style={{
        background: '#202020',
        padding: '25px',
        borderRadius: '12px',
        marginTop: '30px',
        maxWidth: '300px'
      }}>
        <p>Twoje wirtualne saldo:</p>
        <h2 style={{ color: '#d8ad58', marginTop: '10px' }}>
          10 000 monet
        </h2>
      </div>
    </div>
  );
}

export default Dashboard;