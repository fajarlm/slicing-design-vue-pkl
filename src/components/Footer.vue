<template>
  <footer class="footer-container">
    <div class="footer-content">
      
      <div class="footer-top-grid">
        <div class="footer-brand-col">
          <div class="footer-logo">
            <img src="data:image/jpeg;base64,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" 
            width="50"
            >
            <span class="logo-text">
              <span class="tech">Tech</span><span class="nova">Nova</span>
            </span>
          </div>
          <p class="footer-brand-desc">
            Building scalable digital solutions through strategy, design, and engineering
          </p>
          <div class="social-links">
            <a href="#" class="social-icon linkedin">
              <FontAwesomeIcon :icon="faLinkedinIn" />
            </a>

            <a href="#" class="social-icon youtube">
              <FontAwesomeIcon :icon="faYoutube" />
            </a>

            <a href="#" class="social-icon facebook">
              <FontAwesomeIcon :icon="faFacebookF" />
            </a>

            <a href="#" class="social-icon telegram">
              <FontAwesomeIcon :icon="faTelegram" />
            </a>
          </div>
        </div>

        <div class="footer-links-col">
          <h4 class="col-title">Navigation</h4>
          <ul class="links-list">
            <li v-for="link in navLinks" :key="link.label">
              <RouterLink :to="link.route" class="footer-link">
                <p>{{ link.label }}</p>
              </RouterLink>
            </li>
          </ul>
        </div>

        <div class="footer-contact-col">
          <h4 class="col-title">Contact & Location</h4>
          <div class="contact-list">
            <div class="contact-item">
              <span class="icon-circle-bg">
                <FontAwesomeIcon :icon="faEnvelope" />
              </span>
              <span class="item-text">hello@technova.io</span>
            </div>
            <div class="contact-item">
                <FontAwesomeIcon :icon="faLocationDot" />
              <span class="item-text">Jakarta, Indonesia</span>
            </div>
          </div>
        </div>
      </div>

      <div class="footer-divider"></div>

      <div class="footer-bottom">
        <span class="copyright-text"> &copy; 2025 TechNova. All rights reserved. </span>
        <div class="legal-links">
          <RouterLink
            v-for="link in legalLinks"
            :key="link.label"
            :to="link.route"
            class="legal-link"
          >
            {{ link.label }}
          </RouterLink>
        </div>
      </div>
    </div>
  </footer>
</template>

<script>
import { ref } from "vue";
import { FontAwesomeIcon } from "@fortawesome/vue-fontawesome";
import {
  faLinkedinIn,
  faYoutube,
  faFacebookF,
  faTelegram,
} from "@fortawesome/free-brands-svg-icons";
import { faEnvelope, faLocationDot } from "@fortawesome/free-solid-svg-icons";

export default {
  name: "Footer",
  components: {
    FontAwesomeIcon,
  },
  setup() {
    const navLinks = ref([
      { label: "About Us", route: "/" },
      { label: "Services", route: "/services" },
      { label: "Blog", route: "/blog" },
      { label: "Contact", route: "/contact" },
    ]);

    const legalLinks = ref([
      { label: "Privacy Policy", route: "/privacy" },
      { label: "Terms of Service", route: "/terms" },
      { label: "Cookie Settings", route: "/cookies" },
    ]);

    return {
      navLinks,
      legalLinks,
      faLinkedinIn,
      faYoutube,
      faFacebookF,
      faTelegram,
      faEnvelope,
      faLocationDot
      
    };
  },
};
</script>

<style lang="scss">
.footer-container {
  width: 100%;
  background-color: #ffffff;
  padding: 80px 0 40px 0;
  border-top: 1px solid #f1f5f9;

  .footer-content {
    width: 100%;
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 24px;

    .footer-top-grid {
      display: grid;
      grid-template-columns: 1.2fr 0.8fr 1fr;
      gap: 60px;
      margin-bottom: 60px;

      .footer-brand-col {
        display: flex;
        flex-direction: column;
        align-items: flex-start;

        .footer-logo {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 24px;
          text-decoration: none;

          .css-logo-icon {
            position: relative;
            width: 32px;
            height: 32px;
            display: flex;
            align-items: center;
            justify-content: center;

            .icon-circle {
              width: 26px;
              height: 26px;
              background-color: #1e6ffd;
              border-radius: 50%;
            }

            .icon-tail {
              position: absolute;
              bottom: 3px;
              left: 3px;
              width: 8px;
              height: 8px;
              background-color: #1e6ffd;
              border-bottom-left-radius: 2px;
              transform: rotate(45deg);
            }
          }

          .logo-text {
            font-family: "Outfit", sans-serif;
            font-size: 24px;
            font-weight: 700;
            font-style: italic;
            letter-spacing: -0.5px;
            display: flex;
            align-items: center;

            .tech {
              color: #0f172a;
              font-weight: 500;
            }

            .nova {
              color: #0f172a;
              font-weight: 800;
            }
          }
        }

        .footer-brand-desc {
          font-family: "Inter", sans-serif;
          font-size: 15px;
          line-height: 1.6;
          color: #64748b;
          max-width: 320px;
        }

        .social-links {
          display: flex;
          gap: 12px;
          margin-top: 28px;

          .social-icon {
            width: 32px;
            height: 32px;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            font-family: "Outfit", sans-serif;
            font-size: 14px;
            font-weight: 700;
            text-decoration: none;
            transition: transform 0.2s ease;

            &:hover {
              transform: translateY(-2px);
            }

            &.linkedin {
              background-color: #0077b5;
              color: #ffffff;
              border-radius: 4px;
            }

            &.youtube {
              background-color: #ff0000;
              color: #ffffff;
              border-radius: 50%;
              font-size: 10px;
            }

            &.facebook {
              background-color: #1877f2;
              color: #ffffff;
              border-radius: 50%;
              font-family: "Inter", sans-serif;
              font-size: 16px;
            }

            &.telegram {
              background-color: #0088cc;
              color: #ffffff;
              border-radius: 50%;
              font-size: 28px;
            }
          }
        }
      }

      .footer-links-col {
        .col-title {
          font-family: "Outfit", sans-serif;
          font-size: 18px;
          font-weight: 700;
          color: #0f172a;
          margin-bottom: 24px;
        }

        .links-list {
          list-style: none;
          padding: 0;
          margin: 0;
          display: flex;
          flex-direction: column;
          gap: 12px;

          .footer-link {
            font-family: "Inter", sans-serif;
            font-size: 15px;
            color: #64748b;
            text-decoration: none;
            transition: color 0.2s ease;

            &:hover {
              color: #1e6ffd;
            }
          }
        }
      }

      .footer-contact-col {
        .col-title {
          font-family: "Outfit", sans-serif;
          font-size: 18px;
          font-weight: 700;
          color: #0f172a;
          margin-bottom: 24px;
        }

        .contact-list {
          display: flex;
          flex-direction: column;
          gap: 16px;

          .contact-item {
            display: flex;
            align-items: center;
            gap: 12px;

            .icon-circle-bg {
              width: 24px;
              height: 24px;
              border-radius: 50%;
              background-color: #0f172a;
              display: inline-flex;
              align-items: center;
              justify-content: center;
              color: #ffffff;

              .icon-symbol {
                font-size: 11px;
                line-height: 1;
              }
            }

            .item-text {
              font-family: "Inter", sans-serif;
              font-size: 15px;
              color: #0f172a;
              font-weight: 500;
            }
          }
        }
      }
    }

    .footer-divider {
      width: 100%;
      height: 1px;
      background-color: #f1f5f9;
      margin-bottom: 28px;
    }

    .footer-bottom {
      display: flex;
      justify-content: space-between;
      align-items: center;

      .copyright-text {
        font-family: "Inter", sans-serif;
        font-size: 14px;
        color: #94a3b8;
      }

      .legal-links {
        display: flex;
        gap: 24px;

        .legal-link {
          font-family: "Inter", sans-serif;
          font-size: 14px;
          color: #94a3b8;
          text-decoration: none;
          transition: color 0.2s ease;

          &:hover {
            color: #1e6ffd;
          }
        }
      }
    }
  }
}

@media (min-width: 1440px) {
  .footer-container {
    .footer-content {
      max-width: 1400px;
    }
  }
}

@media (max-width: 1024px) {
  .footer-container {
    .footer-content {
      padding: 0 32px;
      .footer-top-grid {
        grid-template-columns: repeat(2, 1fr);
        gap: 40px;
      .footer-brand-col {
        grid-column: span 2 / span 2;
       }
      }

    }
  }
}

@media (max-width: 768px) {
  .footer-container {
    padding: 60px 0 30px 0;

    .footer-content {
      padding: 0 24px;

      .footer-top-grid {
        grid-template-columns: 1fr;
        gap: 40px;
        margin-bottom: 40px;
        .footer-brand-col {
        grid-column: span 1 / span 1;
       }
      }

      .footer-bottom {
        flex-direction: column-reverse;
        align-items: flex-start;
        gap: 20px;

        .legal-links {
          width: 100%;
          flex-direction: column;
          gap: 12px;
        }
      }
    }
  }
}

@media (max-width: 480px) {
  .footer-container {
    padding: 40px 0 24px 0;

    .footer-content {
      padding: 0 16px;

      .footer-top-grid {
        gap: 48px;
        justify-items: center;
        

        .footer-brand-col {
          width: 100%;
          .footer-logo {
            margin-bottom: 16px;
          }
          .footer-brand-desc {
            font-size: 14px;
          }
          .social-links {
            width: 100%;
            justify-content: center;
            margin-top: 20px;
          }
        }

        .footer-links-col {
          width: 100%;

          .col-title {
            margin-bottom: 16px;
            font-size: 18px;
            text-align: center;
          }
          .links-list {
            gap: 10px;

            .footer-link {
              font-size: 14px;
              p{
                text-align: center;
                padding:8px 0 ;
              }
            }
          }
        }

        .footer-contact-col {
          .col-title {
            margin-bottom: 16px;
            font-size: 18px;
          }
          .contact-list {
            gap: 12px;
            .contact-item {
              .item-text {
                font-size: 14px;
              }
            }
          }
        }
      }

      .footer-divider {
        margin-bottom: 20px;
      }

      .footer-bottom {
        gap: 16px;

        .copyright-text {
          font-size: 13px;
        }

        .legal-links {
          gap: 10px;
          .legal-link {
            font-size: 13px;
          }
        }
      }
    }
  }
}
</style>
