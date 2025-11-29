import { Component } from 'react';

class ClassCounter extends Component {
  constructor(props) {
    super(props);

    this.state = {
      count: 0,
    };
  }

  handleIncrement = () => {
    this.setState((prevState) => ({
      count: prevState.count + 1,
    }));
  };

  handleReset = () => {
    this.setState({ count: 0 });
  };

  render() {
    const { label } = this.props;
    const { count } = this.state;

    return (
      <section>
        <h2 style={{ 
          background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text'
        }}>
          Class компонент
        </h2>
        {label && (
          <p style={{ 
            color: '#4a5568',
            fontStyle: 'italic',
            marginBottom: '16px'
          }}>
            {label}
          </p>
        )}
        <p style={{ 
          fontSize: '1.3em', 
          fontWeight: '600',
          color: '#4facfe',
          margin: '20px 0',
          padding: '16px',
          background: 'linear-gradient(135deg, rgba(79, 172, 254, 0.1) 0%, rgba(0, 242, 254, 0.1) 100%)',
          borderRadius: '12px',
          border: '2px solid rgba(79, 172, 254, 0.2)'
        }}>
          Поточне значення: <span style={{ fontSize: '1.5em', color: '#00f2fe' }}>{count}</span>
        </p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
          <button className="small" onClick={this.handleIncrement}>+1</button>
          <button onClick={this.handleReset}>Скинути</button>
        </div>
      </section>
    );
  }
}

export default ClassCounter;
