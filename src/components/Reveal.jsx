/** Scroll-triggered reveal powered by the single AOS instance in App. */
export default function Reveal({ as: Tag = 'div', delay = 0, className = '', children }) {
  return (
    <Tag data-aos="fade-up" data-aos-delay={delay} className={className}>
      {children}
    </Tag>
  );
}
