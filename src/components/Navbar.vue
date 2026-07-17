<template>
  <header class="navbar-container">
    <div class="navbar-content">
      <!-- Logo Section -->
      <RouterLink to="/" class="navbar-brand">
        <!-- Modern SVG Icon representing TechNova -->
        <span class="logo-text">
          <span class="tech">Tech</span><span class="nova">Nova</span>
        </span>
      </RouterLink>

      <!-- Navigation Menu -->
      <nav class="navbar-menu" :class="{ 'is-active': showmenu }">
        <div class="navbar-list" v-for="menu in navbarMenu" :key="menu.id">
          <RouterLink :to="menu.route" class="navbar-link" active-class="active" @click="showmenu = false">
            <div class="navbar-parent-menu">
              <span v-html="menu.label"></span>
            </div>
          </RouterLink>
        </div>
      </nav>

      <!-- Action Button Section -->
      <div class="navbar-actions">
        <RouterLink to="/contact" class="btn-contact">Contact Us</RouterLink>
        
        <!-- Hamburger Menu Button for Mobile -->
        <button class="hamburger-btn" @click="openMenu" :class="{ 'is-active': showmenu }" aria-label="Toggle Navigation">
          <span class="bar"></span>
          <span class="bar"></span>
          <span class="bar"></span>
        </button>
      </div>
    </div>
  </header>
</template>

<script>
import { ref, watch } from "vue";

export default {
  props: {
    navbarMenu: { type: Array, default: () => [] },
  },

  setup() {
    const showmenu = ref(false);
    const openMenu = () => {
      showmenu.value = !showmenu.value;
    };

    // Lock background scroll on mobile when menu is active
    watch(showmenu, (isOpen) => {
      if (isOpen) {
        document.body.style.overflow = "hidden";
      } else {
        document.body.style.overflow = "";
      }
    });

    return {
      showmenu,
      openMenu,
    };
  },
};
</script>

<style lang="scss">
.navbar-container {
  position: sticky;
  top: 0;
  left: 0;
  width: 100%;
  height: 80px;
  background-color: #ffffff;
  border-bottom: 1px solid #f1f5f9;
  z-index: 1000;
  display: flex;
  align-items: center;

  .navbar-content {
    width: 100%;
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 24px;
    display: flex;
    justify-content: space-between;
    align-items: center;

    .navbar-brand {
      display: flex;
      align-items: center;
      gap: 10px;
      text-decoration: none;
      cursor: pointer;

      .logo-icon {
        flex-shrink: 0;
        transition: transform 0.3s ease;
      }

      &:hover .logo-icon {
        transform: rotate(-6deg) scale(1.05);
      }

      .logo-text {
        font-family: 'Outfit', sans-serif;
        font-size: 24px;
        font-weight: 700;
        font-style: italic;
        letter-spacing: -0.5px;
        display: flex;
        align-items: center;

        .tech {
          font-weight: 500;
          color: #0f172a;
        }

        .nova {
          font-weight: 800;
          color: #0f172a;
        }
      }
    }

    .navbar-menu {
      display: flex;
      align-items: center;
      gap: 32px;

      .navbar-list {
        display: flex;
        align-items: center;

        .navbar-link {
          font-family: 'Inter', sans-serif;
          font-size: 15px;
          font-weight: 500;
          text-decoration: none;
          padding: 8px 4px;
          position: relative;
          transition: color 0.2s ease;

          .navbar-parent-menu {
            display: inline-block;
            color: gray;
          }

          &::after {
            content: '';
            position: absolute;
            bottom: 0;
            left: 50%;
            width: 0;
            height: 2px;
            background-color: #1e6ffd;
            transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
            transform: translateX(-50%);
          }
        }
      }
    }

    .navbar-actions {
      display: flex;
      align-items: center;
      gap: 16px;

      .btn-contact {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        background-color: #1e6ffd;
        color: #ffffff;
        font-family: 'Outfit', sans-serif;
        font-size: 15px;
        font-weight: 600;
        padding: 12px 28px;
        border-radius: 9999px;
        border: none;
        cursor: pointer;
        text-decoration: none;
        transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        box-shadow: 0 4px 6px -1px rgba(30, 111, 253, 0.1), 0 2px 4px -1px rgba(30, 111, 253, 0.06);

        &:hover {
          background-color: #1656c9;
          transform: translateY(-2px);
          box-shadow: 0 10px 15px -3px rgba(30, 111, 253, 0.25), 0 4px 6px -2px rgba(30, 111, 253, 0.05);
        }

        &:active {
          transform: translateY(0);
        }
      }

      .hamburger-btn {
        display: none;
        flex-direction: column;
        justify-content: space-between;
        width: 24px;
        height: 18px;
        background: transparent;
        border: none;
        cursor: pointer;
        padding: 0;
        z-index: 1001;

        .bar {
          width: 100%;
          height: 2.5px;
          background-color: #0f172a;
          border-radius: 2px;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }

        &.is-active {
          .bar:nth-child(1) {
            transform: translateY(8px) rotate(45deg);
          }
          .bar:nth-child(2) {
            opacity: 0;
          }
          .bar:nth-child(3) {
            transform: translateY(-8px) rotate(-45deg);
          }
        }
      }
    }
  }
}

@media (max-width: 768px) {
  .navbar-container {
    height: 70px;

    .navbar-content {
      padding: 0 20px;

      .navbar-brand {
        .logo-text {
          font-size: 20px;
        }
      }

      .navbar-menu {
        position: fixed;
        top: 0;
        right: 0;
        width: 100%;
        height: 100vh;
        background-color: rgba(255, 255, 255, 0.98);
        backdrop-filter: blur(15px);
        flex-direction: column;
        justify-content: center;
        align-items: center;
        gap: 32px;
        transform: translateX(100%);
        transition: transform 0.4s cubic-bezier(0.4, 0, 0.2, 1);
        z-index: 999;
        box-shadow: -10px 0 30px rgba(0, 0, 0, 0.05);

        &.is-active {
          transform: translateX(0);
        }

        .navbar-list {
          .navbar-link {
            font-size: 22px;
            font-weight: 600;
          }
        }
      }

      .navbar-actions {
        .btn-contact {
          display: none;
        }

        .hamburger-btn {
          display: flex;
        }
      }
    }
  }
}
</style>
