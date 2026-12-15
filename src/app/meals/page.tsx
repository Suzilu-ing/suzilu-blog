import Link from "next/link";
import { BrandMark } from "@/components/BrandMark";
import PhotoLightbox from "@/components/PhotoLightbox";
import { getAllMeals } from "@/lib/meals";

export default function MealsPage() {
  const meals = getAllMeals();

  return (
    <main className="dbx-page">
      <header className="dbx-topbar">
        <nav className="dbx-term">
          <span className="dbx-term__ps1">{"➜ "}</span>
          <Link href="/" className="dbx-term__seg">
            /home/suzilu
          </Link>
          <span className="dbx-term__sep">/</span>
          <span className="dbx-term__current">meals</span>
          <span className="dbx-term__cursor">&#x2588;</span>
        </nav>
        <BrandMark />
      </header>

      <header className="dbx-article-head">
        <h1 className="dbx-article-head__title">meals</h1>
      </header>

      <section className="dbx-section">
        <div className="dbx-meal-grid">
          {meals.map((meal) => (
            <article key={meal.slug} id={meal.slug} className="dbx-meal-card">
              <div className="dbx-meal-card__img-wrap">
                <img
                  src={meal.thumbnail}
                  alt={meal.title}
                  className="dbx-meal-card__img dbx-meal-card__img--zoomable"
                  loading="lazy"
                />
              </div>
              <div className="dbx-meal-card__info">
                <div className="dbx-meal-card__meta">
                  <h2 className="dbx-meal-card__title">{meal.title}</h2>
                  {meal.date ? (
                    <time className="dbx-meal-card__date">{meal.date}</time>
                  ) : null}
                </div>
                {meal.note ? (
                  <p className="dbx-meal-card__note">{meal.note}</p>
                ) : null}
              </div>
            </article>
          ))}
        </div>
      </section>

      <PhotoLightbox />
    </main>
  );
}
