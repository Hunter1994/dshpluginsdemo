window.__ModuleLoader__.load({
  id: '@local/clock-widget',
  factory(require) {
    const React = require('react');
    const h = React.createElement;

    function Clock() {
      const [now, setNow] = React.useState(() => new Date());
      React.useEffect(() => {
        const timer = setInterval(() => setNow(new Date()), 1000);
        return () => clearInterval(timer);
      }, []);
      const text = now.toLocaleTimeString(undefined, {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
      });
      return h(
        'div',
        {
          'data-clock-widget': true,
          style: {
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            padding: '2px 10px',
            borderRadius: '999px',
            fontSize: '12px',
            fontVariantNumeric: 'tabular-nums',
            opacity: 0.85,
            userSelect: 'none',
          },
        },
        h('span', { 'aria-hidden': true }, '🕒'),
        h('span', { role: 'timer', 'aria-live': 'off' }, text),
      );
    }

    return {
      inject: ['slots'],
      apply(ctx) {
        ctx.slots.inject('conversation.composer.dock', () =>
          ctx.slots.register(
            { name: 'conversation.composer.dock', id: 'clock-widget', order: 5 },
            Clock,
          ),
        );
      },
    };
  },
});
