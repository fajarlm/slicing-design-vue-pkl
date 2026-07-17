<template>
  <section class="hero-container">
    <div class="hero-content">

      <div class="hero-left">
        
        <div class="hero-badge">
          <span class="badge-dot"></span>
          <span class="badge-text">Innovative Solutions for a Digital Future</span>
        </div>

        <h1 class="hero-heading">
          <div class="heading-line line-dark">
            <span class="weight-bold">Technology by </span>
            <span class="weight-bold">Strategy.</span>
          </div>
          <div class="heading-line line-light">
            <span class="weight-medium">Innovation by </span>
            <span class="weight-bold">Design.</span>
          </div>
        </h1>

        <p class="hero-desc">
          We build scalable digital products and technology solutions tailored to your business needs — from strategy, design, to development
        </p>

        <div class="hero-actions">
          <button class="btn-primary">
            Start Your Project &rarr;
          </button>
          <button class="btn-secondary">
            Explore Our Services
          </button>
        </div>

        <div class="hero-trust">
          <div class="avatar-group">
            <img class="avatar" src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80" alt="Avatar Woman" />
            <img class="avatar" src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80" alt="Avatar Man" />
            <img class="avatar" src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=80" alt="Avatar Woman 2" />
          </div>
          <span class="trust-text">Trusted by startups and growing enterprises</span>
        </div>
      </div>

      <div class="hero-right">
        <div class="image-wrapper">
          <img class="hero-image" src="../assets/hero_building.png" alt="TechNova Office Tower" />

          <div class="floating-card card-ui-ux">
            <div class="card-icon-container">
              <div class="css-icon-layers">
                <span class="layer-item first"></span>
                <span class="layer-item second"></span>
                <span class="layer-item third"></span>
              </div>
            </div>
            <div class="card-text">
              <h4 class="card-title">UI/UX Systems</h4>
              <p class="card-subtitle">Consistent & scalable</p>
            </div>
          </div>

          <div class="floating-card card-strategy">
            <div class="card-icon-container">
              <div class="css-icon-strategy">
                <span class="node-circle top-right"></span>
                <span class="node-line"></span>
                <span class="node-circle bottom-left"></span>
              </div>
            </div>
            <div class="card-text">
              <span class="card-title-line">Product</span>
              <span class="card-title-line">Strategy</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: "Hero",
};
</script>

<style lang="scss">
.hero-container {
  width: 100%;
  min-height: calc(100vh - 80px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 60px 0;
  overflow-x: hidden;
  background-color: #ffffff;

  .hero-content {
    width: 100%;
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 24px;
    display: grid;
    grid-template-columns: 1.15fr 0.85fr;
    gap: 80px;
    align-items: center;

    .hero-left {
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      z-index: 5;

      .hero-badge {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        background-color: #eff6ff;
        border: 1px solid #dbeafe;
        border-radius: 9999px;
        padding: 8px 16px;
        margin-bottom: 32px;

        .badge-dot {
          width: 7px;
          height: 7px;
          background-color: #1e6ffd;
          border-radius: 50%;
        }

        .badge-text {
          font-family: 'Inter', sans-serif;
          font-size: 13.5px;
          font-weight: 600;
          color: #1e6ffd;
        }
      }

      .hero-heading {
        font-family: 'Outfit', sans-serif;
        font-size: 64px;
        line-height: 1.12;
        margin-bottom: 28px;
        letter-spacing: -1.5px;

        .heading-line {
          display: block;

          .weight-medium {
            font-weight: 600;
          }

          .weight-bold {
            font-weight: 800;
          }

          &.line-dark {
            color: #0f172a;
          }

          &.line-light {
            color: #94a3b8;
            max-width: 80%;
          }
        }
      }

      .hero-desc {
        font-family: 'Inter', sans-serif;
        font-size: 16px;
        line-height: 1.7;
        color: #64748b;
        margin-bottom: 40px;
        max-width: 520px;
      }

      .hero-actions {
        display: flex;
        align-items: center;
        gap: 16px;
        margin-bottom: 48px;

        .btn-primary {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          background-color: #1e6ffd;
          color: #ffffff;
          font-family: 'Outfit', sans-serif;
          font-size: 15px;
          font-weight: 600;
          padding: 16px 32px;
          border-radius: 9999px;
          border: none;
          cursor: pointer;
          transition: all 0.3s ease;
          box-shadow: 0 4px 14px rgba(30, 111, 253, 0.25);

          &:hover {
            background-color: #1656c9;
            transform: translateY(-2px);
            box-shadow: 0 10px 20px rgba(30, 111, 253, 0.35);
          }
        }

        .btn-secondary {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          background-color: #ffffff;
          color: #334155;
          font-family: 'Outfit', sans-serif;
          font-size: 15px;
          font-weight: 600;
          padding: 16px 32px;
          border-radius: 9999px;
          border: 1px solid #e2e8f0;
          cursor: pointer;
          transition: all 0.3s ease;

          &:hover {
            background-color: #f8fafc;
            border-color: #cbd5e1;
            transform: translateY(-2px);
          }
        }
      }

      .hero-trust {
        display: flex;
        align-items: center;
        gap: 16px;

        .avatar-group {
          display: flex;
          align-items: center;

          .avatar {
            width: 36px;
            height: 36px;
            border-radius: 50%;
            border: 3px solid #ffffff;
            margin-left: -12px;
            object-fit: cover;

            &:first-child {
              margin-left: 0;
            }
          }
        }

        .trust-text {
          font-family: 'Inter', sans-serif;
          font-size: 13px;
          font-weight: 500;
          color: #64748b;
        }
      }
    }

    .hero-right {
      position: relative;
      display: flex;
      justify-content: center;
      align-items: center;

      .image-wrapper {
        position: relative;
        width: 100%;
        max-width: 440px;
        aspect-ratio: 0.9;
        border-radius: 36px;
        box-shadow: 0 20px 40px rgba(0, 0, 0, 0.05);

        .hero-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
          border-radius: 36px;
        }

        .card-ui-ux {
          position: absolute;
          top: 0;
          left: -40px;
          background-color: #ffffff;
          border-radius: 20px;
          padding: 16px 20px;
          display: flex;
          align-items: center;
          gap: 14px;
          box-shadow: 0 20px 45px rgba(0, 0, 0, 0.08);
          border: 1px solid rgba(226, 232, 240, 0.6);
          transition: all 0.3s ease;
          z-index: 10;

          .card-icon-container {
            width: 42px;
            height: 42px;
            border-radius: 50%;
            background-color: #1e6ffd;
            display: flex;
            align-items: center;
            justify-content: center;

            .css-icon-layers {
              position: relative;
              width: 18px;
              height: 16px;

              .layer-item {
                position: absolute;
                width: 14px;
                height: 5px;
                border: 2px solid #ffffff;
                border-radius: 1.5px;
                background-color: #1e6ffd;
                transform: rotate(-25deg) skewX(25deg);
                left: 2px;

                &.first {
                  top: 0px;
                  z-index: 3;
                  background-color: #ffffff;
                }
                &.second {
                  top: 4px;
                  z-index: 2;
                  border-color: rgba(255, 255, 255, 0.85);
                }
                &.third {
                  top: 8px;
                  z-index: 1;
                  border-color: rgba(255, 255, 255, 0.65);
                }
              }
            }
          }

          .card-text {
            display: flex;
            flex-direction: column;

            .card-title {
              font-family: 'Outfit', sans-serif;
              font-size: 15px;
              font-weight: 700;
              color: #0f172a;
              margin: 0;
            }

            .card-subtitle {
              font-family: 'Inter', sans-serif;
              font-size: 12px;
              font-weight: 500;
              color: #64748b;
              margin: 2px 0 0 0;
            }
          }

          &:hover {
            transform: translateY(-4px) scale(1.02);
            box-shadow: 0 30px 60px rgba(0, 0, 0, 0.12);
          }
        }

        .card-strategy {
          position: absolute;
          bottom: 12%;
          right: -40px;
          background-color: #ffffff;
          border-radius: 20px;
          padding: 20px;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 12px;
          box-shadow: 0 20px 45px rgba(0, 0, 0, 0.08);
          border: 1px solid rgba(226, 232, 240, 0.6);
          transition: all 0.3s ease;
          z-index: 10;
          text-align: center;
          min-width: 105px;

          .card-icon-container {
            width: 42px;
            height: 42px;
            border-radius: 50%;
            background-color: #1e6ffd;
            display: flex;
            align-items: center;
            justify-content: center;

            .css-icon-strategy {
              position: relative;
              width: 18px;
              height: 18px;

              .node-circle {
                position: absolute;
                width: 5px;
                height: 5px;
                border: 2.2px solid #ffffff;
                border-radius: 50%;
                background-color: #1e6ffd;

                &.top-right {
                  top: 1px;
                  right: 1px;
                }
                &.bottom-left {
                  bottom: 1px;
                  left: 1px;
                }
              }

              .node-line {
                position: absolute;
                top: 8px;
                left: 3px;
                width: 12px;
                height: 2px;
                background-color: #ffffff;
                transform: rotate(-45deg);
              }
            }
          }

          .card-text {
            display: flex;
            flex-direction: column;
            align-items: center;

            .card-title-line {
              font-family: 'Outfit', sans-serif;
              font-size: 13.5px;
              font-weight: 700;
              color: #0f172a;
              line-height: 1.2;
              display: block;
            }
          }

          &:hover {
            transform: translateY(-4px) scale(1.02);
            box-shadow: 0 30px 60px rgba(0, 0, 0, 0.12);
          }
        }
      }
    }
  }
}

@media (min-width: 1440px) {
  .hero-container {
    .hero-content {
      max-width: 1400px;
      grid-template-columns: 1.2fr 0.8fr;
      gap: 120px;

      .hero-left {
        .hero-heading {
          font-size: 72px;
        }
        .hero-desc {
          font-size: 18px;
          max-width: 600px;
        }
      }
      .hero-right {
        .image-wrapper {
          max-width: 520px;
        }
      }
    }
  }
}

@media (max-width: 1024px) {
  .hero-container {
    .hero-content {
      gap: 40px;
      grid-template-columns: 1.1fr 0.9fr;

      .hero-left {
        .hero-heading {
          font-size: 52px;
        }
      }
      .hero-right {
        .image-wrapper {
          .card-ui-ux {
            left: -20px;
          }
          .card-strategy {
            right: -20px;
          }
        }
      }
    }
  }
}

@media (max-width: 768px) {
  .hero-container {
    padding: 60px 0;

    .hero-content {
      grid-template-columns: 1fr;
      gap: 60px;

      .hero-left {
        align-items: center;
        text-align: center;

        .hero-badge {
          margin-bottom: 24px;
        }

        .hero-heading {
          font-size: 44px;
        }
        
        .hero-desc {
          margin-left: auto;
          margin-right: auto;
        }

        .hero-actions {
          width: 100%;
          flex-direction: column;
          align-items: stretch;
          gap: 12px;

          button {
            width: 100%;
            justify-content: center;
          }
        }

        .hero-trust {
          justify-content: center;
        }
      }
      .hero-right {
        margin-top: 20px;

        .image-wrapper {
          max-width: 380px;

          .card-ui-ux {
            left: -10px;
          }
          .card-strategy {
            right: -10px;
          }
        }
      }
    }
  }
}

@media (max-width: 480px) {
  .hero-container {
    padding: 40px 0;

    .hero-content {
      padding: 0 16px;
      gap: 40px;

      .hero-left {
        .hero-badge {
          margin-bottom: 16px;
          padding: 6px 12px;
          
          .badge-text {
            font-size: 12px;
          }
        }

        .hero-heading {
          font-size: 34px;
          line-height: 1.2;
          margin-bottom: 18px;
        }

        .hero-desc {
          font-size: 14.5px;
          margin-bottom: 28px;
        }

        .hero-actions {
          margin-bottom: 32px;
          
          .btn-primary, .btn-secondary {
            padding: 14px 28px;
            font-size: 14.5px;
          }
        }
      }

      .hero-right {
        .image-wrapper {
          max-width: 100%;
          aspect-ratio: 1;

          .card-ui-ux {
            left: -5px;
            top: 0;
            padding: 12px 14px;
            gap: 10px;
            
            .card-text {
              .card-title {
                font-size: 13px;
              }
              .card-subtitle {
                font-size: 11px;
              }
            }
          }

          .card-strategy {
            right: -5px;
            bottom: 2%;
            padding: 14px;
            gap: 8px;
            min-width: 90px;
            
            .card-text {
              .card-title-line {
                font-size: 12px;
              }
            }
          }
        }
      }
    }
  }
}
</style>
