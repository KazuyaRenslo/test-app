function Card() {
    const title = "About me";
    const description = "I love to play video games, especially first-person shooters. I also enjoy reading books and learning new things.";
    const emoji = "(👤)";
  return (
    <div className="card">
        <span style= {{ fontSize: "48px" }}>{emoji}</span>
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  );
}
export default Card;