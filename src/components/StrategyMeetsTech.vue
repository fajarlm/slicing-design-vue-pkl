<template>
  <section class="strategy-container">
    <div class="strategy-content">
      <!-- Section header with contrast colors -->
      <div class="strategy-header">
        <h2 class="strategy-title">
          <span class="dark-text">Where Strategy Meets</span>
          <span class="light-text">Technology.</span>
        </h2>
      </div>

      <!-- Asymmetrical media grid -->
      <div class="strategy-grid">
        <!-- Left Column: Portrait photo -->
        <div class="strategy-left">
          <img class="vertical-img" src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&auto=format&fit=crop&q=80" alt="Team meeting and strategy discussion" />
        </div>

        <!-- Right Column: Facade photo + Info Card -->
        <div class="strategy-right">
          <div class="horizontal-img-wrapper">
            <img class="horizontal-img" src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&auto=format&fit=crop&q=80" alt="Modern office architectural facade" />
          </div>

          <div class="info-card">
            <p class="info-text">
              Founded in <span class="highlight-blue">2018</span>, TechNova partners with growing companies to build scalable digital solutions. We combine strategic thinking, thoughtful design, and robust engineering to solve real business challenges.
            </p>
            <button class="btn-primary-mini">
              Start a Project &rarr;
            </button>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: "StrategyMeetsTech",
};
</script>

<style lang="scss">
.strategy-container {
  padding: 100px 0;
  background-color: #ffffff;

  .strategy-content {
    width: 100%;
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 24px;

    .strategy-header {
      margin-bottom: 56px;

      .strategy-title {
        font-family: 'Outfit', sans-serif;
        font-size: 48px;
        line-height: 1.15;
        font-weight: 700;
        letter-spacing: -1px;

        .dark-text {
          display: block;
          color: #0f172a;
        }

        .light-text {
          display: block;
          color: #94a3b8;
        }
      }
    }

    .strategy-grid {
      display: grid;
      grid-template-columns: 0.9fr 1.1fr;
      gap: 48px;
      align-items: stretch;

      .strategy-left {
        width: 100%;

        .vertical-img {
          width: 100%;
          height: 100%;
          max-height: 480px;
          object-fit: cover;
          border-radius: 28px;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.03);
        }
      }

      .strategy-right {
        display: flex;
        flex-direction: column;
        gap: 32px;

        .horizontal-img-wrapper {
          width: 100%;
          height: 200px;

          .horizontal-img {
            width: 100%;
            height: 100%;
            object-fit: cover;
            border-radius: 28px;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.03);
          }
        }

        .info-card {
          background-color: #f8fafc;
          border-radius: 28px;
          padding: 36px;
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          justify-content: space-between;
          flex-grow: 1;
          border: 1px solid #f1f5f9;

          .info-text {
            font-family: 'Inter', sans-serif;
            font-size: 15px;
            line-height: 1.7;
            color: #475569;
            margin-bottom: 28px;

            .highlight-blue {
              color: #1e6ffd;
              font-weight: 600;
            }
          }

          .btn-primary-mini {
            display: inline-flex;
            align-items: center;
            gap: 8px;
            background-color: #1e6ffd;
            color: #ffffff;
            font-family: 'Outfit', sans-serif;
            font-size: 14.5px;
            font-weight: 600;
            padding: 12px 28px;
            border-radius: 9999px;
            border: none;
            cursor: pointer;
            transition: all 0.3s ease;
            box-shadow: 0 4px 10px rgba(30, 111, 253, 0.15);

            &:hover {
              background-color: #1656c9;
              transform: translateY(-2px);
              box-shadow: 0 8px 16px rgba(30, 111, 253, 0.25);
            }
          }
        }
      }
    }
  }
}

@media (min-width: 1440px) {
  .strategy-container {
    .strategy-content {
      max-width: 1400px;
      .strategy-header {
        .strategy-title {
          font-size: 56px;
        }
      }
      .strategy-grid {
        gap: 60px;
        .strategy-left {
          .vertical-img {
            max-height: 560px;
          }
        }
        .strategy-right {
          gap: 40px;
          .horizontal-img-wrapper {
            height: 240px;
          }
          .info-card {
            padding: 48px;
            .info-text {
              font-size: 16px;
            }
          }
        }
      }
    }
  }
}

@media (max-width: 1024px) {
  .strategy-container {
    .strategy-content {
      padding: 0 32px;
      .strategy-grid {
        gap: 32px;
      }
    }
  }
}

@media (max-width: 768px) {
  .strategy-container {
    padding: 80px 0;

    .strategy-content {
      padding: 0 24px;
      
      .strategy-header {
        margin-bottom: 40px;
        text-align: center;
        
        .strategy-title {
          font-size: 36px;
        }
      }
      .strategy-grid {
        grid-template-columns: 1fr;
        gap: 32px;

        .strategy-left .vertical-img {
          max-height: 380px;
        }
        
        .strategy-right {
          gap: 24px;
          .horizontal-img-wrapper {
            height: 200px;
          }
          .info-card {
            align-items: center;
            text-align: center;
            padding: 32px 24px;
          }
        }
      }
    }
  }
}

@media (max-width: 480px) {
  .strategy-container {
    padding: 60px 0;

    .strategy-content {
      padding: 0 16px;
      
      .strategy-header {
        margin-bottom: 32px;
        .strategy-title {
          font-size: 28px;
        }
      }
      
      .strategy-grid {
        gap: 24px;
        
        .strategy-left .vertical-img {
          max-height: 280px;
          border-radius: 20px;
        }
        
        .strategy-right {
          .horizontal-img-wrapper {
            height: 150px;
            .horizontal-img {
              border-radius: 20px;
            }
          }
          .info-card {
            padding: 24px 16px;
            border-radius: 20px;
            
            .info-text {
              font-size: 14px;
              line-height: 1.6;
              margin-bottom: 20px;
            }
            .btn-primary-mini {
              width: 100%;
              justify-content: center;
            }
          }
        }
      }
    }
  }
}
</style>
