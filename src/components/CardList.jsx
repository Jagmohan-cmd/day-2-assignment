import Card from "./Card";

const CardList = ({ items }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4">
      {items.map((item, index) => (
        <Card key={index} name={item.name} description={item.description} />
      ))}
    </div>
  );
};

export default CardList;
