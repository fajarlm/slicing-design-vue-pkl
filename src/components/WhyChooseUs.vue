<template>
  <section class="features-container">
    <div class="features-header">
      <h2 class="features-title">Why Companies Choose TechNova</h2>
      <p class="features-subtitle">
        We deliver technology solutions designed to scale with your business goals.
      </p>
    </div>

    <div class="features-content">
      <div class="feature-card" v-for="item in features" :key="item.id">
        <div class="feature-icon-wrapper">
          <div v-if="item.iconType === 'target'" class="css-icon-target">
            <span class="top-ring"></span>
          </div>
          <div v-else-if="item.iconType === 'edit'" class="css-icon-edit-pencil">
            🖋️
          </div>
          <div v-else-if="item.iconType === 'terminal'" class="css-icon-terminal">
            &lt;/&gt;
          </div>
        </div>
        <h3 class="feature-card-title">{{ item.title }}</h3>
        <p class="feature-card-desc">{{ item.desc }}</p>
      </div>
    </div>
  </section>
</template>

<script>
import { ref } from "vue";

export default {
  name: "WhyChooseUs",
  setup() {
    const features = ref([
      {
        id: 1,
        title: "Product Strategy",
        desc:
          "Turning ideas into scalable digital products aligned with your business goals",
        iconType: "target",
      },
      {
        id: 2,
        title: "UI/UX & Design Systems",
        desc: "Designing consistent, user-focused interfaces across platforms",
        iconType: "edit",
      },
      {
        id: 3,
        title: "Dev-Ready Delivery",
        desc: "Solusi yang siap dikembangkan secara efisien dan berkelanjutan",
        iconType: "terminal",
      },
    ]);

    return {
      features,
    };
  },
};
</script>

<style lang="scss">
.features-container {
  padding: 100px 0;
  background-color: #ffffff;
  display: flex;
  flex-direction: column;
  align-items: center;

  .features-header {
    text-align: center;
    margin-bottom: 64px;
    padding: 0 24px;

    .features-title {
      font-family: "Outfit", sans-serif;
      font-size: 42px;
      font-weight: 600;
      color: #0f172a;
      margin-bottom: 12px;
      letter-spacing: -0.5px;
    }

    .features-subtitle {
      font-family: "Inter", sans-serif;
      font-size: 14px;
      color: #64748b;
    }
  }

  .features-content {
    width: 100%;
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 24px;
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 48px;

    .feature-card {
      display: flex;
      flex-direction: column;
      align-items: center;
      text-align: center;

      .feature-icon-wrapper {
        width: 48px;
        height: 48px;
        border-radius: 50%;
        background-color: #eff6ff;
        display: flex;
        align-items: center;
        justify-content: center;
        margin-bottom: 24px;
        transition: all 0.3s ease;

        .css-icon-target {
          position: relative;
          width: 20px;
          height: 20px;
          display: flex;
          align-items: center;
          justify-content: center;

          .top-ring {
            position: absolute;
            width: 16px;
            height: 16px;
            padding: 10;
            top:-40%;
            right: -50%;
            border: 1px solid#dbeafe ;
            background: #68707c;
            border-radius: 50%;
          }

        }

        .css-icon-edit-pencil {
          position: relative;
          width: 20px;
          height: 20px;
          display: flex;
          align-items: center;
          justify-content: center;

          .edit-square {
            width: 14px;
            height: 14px;
            border: 2px solid #1e6ffd;
            border-radius: 3.5px;
          }

          .edit-pencil {
            position: absolute;
            width: 4px;
            height: 8px;
            background-color: #1e6ffd;
            transform: rotate(45deg) translate(0.5px, -0.5px);
            border-radius: 1px;
          }
        }

        .css-icon-terminal {
          position: relative;
          width: 20px;
          height: 20px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: blue;

          .terminal-border {
            position: absolute;
            width: 17px;
            height: 14px;
            border: 2.2px solid #1e6ffd;
            border-radius: 3.5px;
            .terminal-dash {
              position: absolute;
              top: 9px;
              left: 5px;
              width: 5px;
              height: 2px;
              background-color: #1e6ffd;
            }

            .terminal-dot {
              position: absolute;
              top: 9px;
              left: 11px;
              width: 3px;
            }
          }

          &:hover .feature-icon-wrapper {
            transform: translateY(-4px);
            background-color: #dbeafe;
          }

          .feature-card-title {
            font-family: "Outfit", sans-serif;
            font-size: 24px;
            font-weight: 700;
            color: #0f172a;
            margin-bottom: 12px;
          }

          .feature-card-desc {
            font-family: "Inter", sans-serif;
            font-size: 14.5px;
            line-height: 1.6;
            color: #64748b;
            max-width: 290px;
          }
          height: 2px;
        }
        background-color: #8899b6;
      }
    }
  }
}

@media (min-width: 1440px) {
  .features-container {
    .features-content {
      max-width: 1400px;
      gap: 60px;
    }
  }
}

@media (max-width: 1024px) {
  .features-container {
    .features-content {
      gap: 32px;
      padding: 0 32px;
       .feature-card {
        .feature-card-title {
          font-size: 16px;
        }
        .feature-card-desc {
          font-size: 12px;
        }
       }

    }
  }
}

@media (max-width: 768px) {
  .features-container {
    padding: 80px 0;

    .features-header {
      margin-bottom: 48px;
      .features-title {
        font-size: 32px;
      }
    }
    .features-content {
      grid-template-columns: 1fr;
      gap: 40px;
      padding: 0 24px;

      .feature-card {
        .feature-card-desc {
          max-width: 100%;
        }
      }
    }
  }
}

@media (max-width: 480px) {
  .features-container {
    padding: 60px 0;

    .features-header {
      margin-bottom: 36px;
      padding: 0 16px;

      .features-title {
        font-size: 26px;
      }
      .features-subtitle {
        font-size: 14.5px;
      }
    }
    .features-content {
      padding: 0 16px;
      gap: 32px;
    }
  }
}
</style>
