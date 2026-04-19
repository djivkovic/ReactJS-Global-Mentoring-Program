import React from 'react';
import './Counter.css';
import type { CounterProps, CounterState } from './Counter.types';

class Counter extends React.Component<CounterProps, CounterState> {
  constructor(props: CounterProps) {
    super(props);

    this.state = {
      count: props.initialValue,
    };
  }

  decrement = (): void => {
    this.setState((prevState) => ({
      count: prevState.count - 1,
    }));
  };

  increment = (): void => {
    this.setState((prevState) => ({
      count: prevState.count + 1,
    }));
  };

  render() {
    return React.createElement(
      'div',
      { className: 'counter' },
      React.createElement('h2', { className: 'counter__value' }, this.state.count),
      React.createElement(
        'div',
        { className: 'counter__actions' },
        React.createElement(
          'button',
          {
            className: 'counter__button',
            onClick: this.decrement,
            type: 'button',
          },
          '-1'
        ),
        React.createElement(
          'button',
          {
            className: 'counter__button',
            onClick: this.increment,
            type: 'button',
          },
          '+1'
        )
      )
    );
  }
}

export default Counter;