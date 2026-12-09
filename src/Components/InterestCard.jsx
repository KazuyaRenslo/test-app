function Card() {
    const title = "My Best interests";
    const description = "Playing soccer, I love playing soccer because it's fun and keeps me fit.";
    const emoji = "(⚽)";
  return (
    <div className="card">
        <span style= {{ fontSize: "48px" }}>{emoji}</span>
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  );
}
export default Card;