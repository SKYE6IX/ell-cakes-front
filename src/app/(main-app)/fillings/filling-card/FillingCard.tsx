import type { Filling } from "../fillingsList";
import CustomImage from "@/components/custom-image/CustomImage";
import "./filling-card.scss";

type FillingCardProps = {
  filling: Filling;
};

function FillingCard({ filling }: FillingCardProps) {
  return (
    <article className="filling-card">
      <div className="filling-card__media">
        <CustomImage
          src={filling.image}
          alt={`Начинка «${filling.name}» в разрезе`}
          fill
          sizes="(max-width: 600px) 50vw, (max-width: 912px) 33vw, 280px"
          className="filling-card__image"
        />
      </div>

      <div className="filling-card__content">
        <h3 className="filling-card__name">{filling.name}</h3>

        <div className="filling-card__prices">
          <p className="filling-card__price">
            минимальный вес <span className="filling-card__nowrap">{filling.minWeight}</span> -{" "}
            <span className="filling-card__nowrap">{filling.minWeightPrice}</span>
          </p>
          <p className="filling-card__price">
            1 кг - <span className="filling-card__nowrap">{filling.pricePerKg}</span>
          </p>
        </div>

        <ul className="filling-card__description">
          {filling.description.map((item) => (
            <li key={item} className="filling-card__description-item">
              {item}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}

export default FillingCard;
