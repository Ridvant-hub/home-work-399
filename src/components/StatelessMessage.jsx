
function StatelessMessage({ title, description, accent }) {
  return (
    <section>
      <h2 style={{ 
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        backgroundClip: 'text'
      }}>
        {title}
      </h2>
      <p style={{ fontSize: '1.1em', lineHeight: '1.8' }}>{description}</p>
      {accent && (
        <p style={{ 
          marginTop: '16px',
          padding: '16px',
          background: 'linear-gradient(135deg, rgba(240, 147, 251, 0.15) 0%, rgba(245, 87, 108, 0.15) 100%)',
          borderRadius: '12px',
          borderLeft: '4px solid #f093fb',
          fontSize: '1.05em'
        }}>
          <strong style={{ color: '#f5576c' }}>{accent}</strong>
        </p>
      )}
    </section>
  );
}

export default StatelessMessage;
