"use client";
import React from "react";
import Link from "next/link";
import Image from "next/image";
import Button from "../button/Button";
import "./footer.scss";
import logo from "./logo-pink.svg";
import Telegram from "../icons/Telegram";
import Instagram from "../icons/Instagram";
import WhatsApp from "../icons/WhatsApp";

function Footer() {
  const navLinks = [
    { name: "Доставка и оплата", href: "/delivery" },
    { name: "FAQ", href: "/faq" },
    { name: "Сотрудничество", href: "/collaboration" },
    { name: "Контакты", href: "/contact" },
  ];

  return (
    <footer className="footer">
      <div className="footer__inner-wrapper">
        <div className="footer__top-section">
          <div className="footer__link-wrapper">
            <div className="footer__nav">
              <h3 className="footer__title">
                Сделайте свой праздник ещё слаще вместе с нашей кондитерской!
              </h3>
              <Button textKey="Заказать" href="/collections" />
              <ul className="footer__link-list">
                {navLinks.map((nav) => (
                  <li key={nav.name} className="footer__link-list-item">
                    <Link href={nav.href} data-testid="footer-nav">
                      {nav.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h5 className="footer__contact-title">Будем на связи!</h5>
              <ul className="footer__contact-list">
                <li className="footer__contact-list-item">
                  <Link href="mailto:info@ellcakes.net">info@ellcakes.net</Link>
                </li>
                <li className="footer__contact-list-item">
                  <Link href="tel:+79651950599">+7(965)-195-05-99</Link>
                </li>
                <li className="footer__contact-list-item">
                  <Link target="_blank" href="https://yandex.ru/maps/-/CPA4mEP8">
                    Котельники, ул. Кузьминская, 17
                  </Link>
                </li>
              </ul>
            </div>
          </div>
          <div className="footer__social-media-wrapper">
            <div>
              <Link
                className="footer__social-media-item"
                target="_blank"
                href="https://t.me/by_ellcakes"
              >
                <Telegram />
              </Link>
              <Link
                className="footer__social-media-item"
                target="_blank"
                href="https://www.instagram.com/ell_cakes?igsh=aTBobjM1cXYzc2Y4"
              >
                <Instagram />
              </Link>
              <Link
                className="footer__social-media-item"
                target="_blank"
                href="https://wa.me/79651950599"
              >
                <WhatsApp />
              </Link>
            </div>
            <Image
              className="footer__social-media-logo"
              src={logo}
              alt="EllCakes logo"
              data-testid="footer-logo"
            />
          </div>
        </div>
        <div className="footer__line"></div>
        <div className="footer__bottom-section">
          <h2 className="footer__bottom-title">EllCakes</h2>
          <Link href="/privacy" className="footer__bottom-text">
            Политика конфиденциальности
          </Link>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
