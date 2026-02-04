/* tsParticles - https://github.com/tsparticles/tsparticles */

/* Helper: base particle options in tsParticles format (camelCase) */
function fairyParticleOptions(overrides) {
    const base = {
        particles: {
            number: {
                value: 600,
                density: {
                    enable: true,
                    valueArea: 400
                }
            },
            color: { value: ['#ffffff', '#e8e0d5', '#d4c4b0', '#f5f0e8'] },
            shape: {
                type: 'circle',
                stroke: { width: 0, color: '#000000' }
            },
            shadow: {
                enable: true,
                blur: 8,
                color: 'rgba(255, 255, 255, 0.6)',
                offset: { x: 0, y: 0 }
            },
            opacity: {
                value: 0.9,
                random: true,
                animation: {
                    enable: true,
                    speed: 1.2,
                    sync: false
                }
            },
            size: {
                value: { min: 0.5, max: 2.5 },
                random: true,
                animation: {
                    enable: true,
                    speed: 1.5,
                    sync: false
                }
            },
            links: { enable: false },
            move: {
                enable: true,
                speed: 2.5,
                direction: 'bottom',
                random: true,
                straight: false,
                outModes: { default: 'out' },
                bounce: false
            }
        },
        interactivity: {
            detectsOn: 'canvas',
            events: {
                onHover: { enable: false },
                onClick: { enable: false }
            }
        },
        detectRetina: true
    };
    return deepMerge(base, overrides || {});
}

function deepMerge(target, source) {
    const out = { ...target };
    for (const key of Object.keys(source)) {
        if (source[key] && typeof source[key] === 'object' && !Array.isArray(source[key]) && source[key].constructor === Object) {
            out[key] = deepMerge(target[key] || {}, source[key]);
        } else {
            out[key] = source[key];
        }
    }
    return out;
}

/* Initialize tsParticles and load all particle containers */
// Wait for DOM and tsParticles to be ready
document.addEventListener('DOMContentLoaded', async () => {
    // Ensure tsParticles is available
    if (typeof tsParticles === 'undefined') {
        console.error('tsParticles is not loaded');
        return;
    }

    // Optional: load plugins if the loader exists (bundle usually auto-initializes)
    try {
        if (typeof loadFull !== 'undefined') {
            await loadFull(tsParticles);
        } else if (typeof window.loadFull !== 'undefined') {
            await window.loadFull(tsParticles);
        } else if (typeof loadSlim !== 'undefined') {
            await loadSlim(tsParticles);
        } else if (typeof window.loadSlim !== 'undefined') {
            await window.loadSlim(tsParticles);
        }
    } catch (error) {
        console.warn('tsParticles loader not available or already initialized:', error);
    }

    /* Outer funnel – fewer particles at edges */
    const container1 = await tsParticles.load({
        id: 'particles-cloud-2',
        options: fairyParticleOptions({
            particles: {
                // Dense field of tiny stars
                number: { value: 2000, density: { enable: true, valueArea: 50 } },
                size: { value: { min: 0.2, max: 1.0 }, random: true },
                // No movement, just twinkling
                move: {
                    enable: false,
                    speed: 0
                },
                opacity: {
                    value: 1,
                    random: true,
                    animation: {
                        enable: true,
                        speed: 1.2,
                        minimumValue: 0.5,
                        sync: false
                    }
                }
            }
        })
    });
    // console.log('Particles-fairy loaded:', container1);

    /* Center strip – more particles in the middle of the funnel */
    await tsParticles.load({
        id: 'particles-fairy-center',
        options: {
            particles: {
                number: {
                    // We use an emitter for the burst, so keep base particles at 0
                    value: 0
                },
                color: { value: ['#ffffff', '#e8e0d5', '#d4c4b0', '#f5f0e8'] },
                shape: { type: 'circle' },
                opacity: { value: 1, random: true },
                size: { value: { min: 0.3, max: 2 }, random: true },
                // Destroy particles after some time (prevents endless accumulation / lag)
                life: {
                    duration: {
                        // Keep particles alive longer for a denser fairy trail
                        value: { min: 8, max: 12 }
                    },
                    // Allow multiple life cycles before final destroy
                    count: 4
                },
                links: { enable: false },
                collisions: { enable: false },
                move: {
                    enable: true,
                    speed: 0.5,
                    direction: 'bottom',
                    angle: {
                        offset: 0,
                        value: 170
                    },
                    random: false,
                    straight: false,
                    // Don't wrap or bounce off boundaries — just remove when out
                    outModes: { default: 'destroy' },
                    bounce: false
                }
            },
            emitters: {
                // Emit from top-center of this container
                position: { x: 50, y: 0 },
                rate: {
                    // Continuous flow (small amount, frequent)
                    quantity: 20,
                    delay: 0.05
                },
                // keep emitting forever
                life: { count: 0 },
                size: { width: 0, height: 0 }
            },
            interactivity: {
                detectsOn: 'canvas',
                events: { onHover: { enable: false }, onClick: { enable: false } }
            },
            detectRetina: true
        }
    });

    /* Rainbow strip */
    await tsParticles.load({
        id: 'particles-rainbow',
        options: fairyParticleOptions({
            particles: {
                number: { value: 5000, density: { enable: true, valueArea: 200 } },
                move: {
                    enable: true,
                    speed: 2.5,
                    direction: 'bottom',
                    random: false,
                    straight: true,
                    outModes: { default: 'out' },
                    bounce: false
                }
            }
        })
    });

    /* Rainbow top – burst from center in all directions */
    await tsParticles.load({
        id: 'particles-rainbow-top',
        options: {
            particles: {
                number: {
                    // We use an emitter for the burst, so keep base particles at 0
                    value: 0
                },
                color: { value: ['#ffffff', '#e8e0d5', '#d4c4b0', '#f5f0e8'] },
                shape: { type: 'circle' },
                opacity: { value: 1, random: true },
                size: { value: { min: 0.3, max: 2 }, random: true },
                // Destroy particles after some time (prevents endless accumulation / lag)
                life: {
                    duration: {
                        value: { min: 6, max: 10 }
                    },
                    count: 5
                },
                links: { enable: false },
                collisions: { enable: false },
                move: {
                    enable: true,
                    speed: 0.5,
                    direction: 'bottom',
                    angle: {
                        offset: 0,
                        value: 170
                    },
                    random: false,
                    straight: false,
                    // Don't wrap or bounce off boundaries — just remove when out
                    outModes: { default: 'destroy' },
                    bounce: false
                }
            },
            emitters: {
                // Emit from top-center of this container
                position: { x: 70, y: 0 },
                rate: {
                    // Continuous flow (more particles, still frequent)
                    quantity: 14,
                    delay: 0.04
                },
                // keep emitting forever
                life: { count: 0 },
                size: { width: 0, height: 0 }
            },
            interactivity: {
                detectsOn: 'canvas',
                events: { onHover: { enable: false }, onClick: { enable: false } }
            },
            detectRetina: true
        }
    });

    /* Full overlay – no particles by default */
    await tsParticles.load({
        id: 'particles-cloud',
        options: fairyParticleOptions({
            particles: {
                // Dense field of tiny stars
                number: { value: 2000, density: { enable: true, valueArea: 50 } },
                size: { value: { min: 0.3, max: 1.4 }, random: true },
                // No movement, just twinkling
                move: {
                    enable: false,
                    speed: 0
                },
                opacity: {
                    value: 1,
                    random: true,
                    animation: {
                        enable: true,
                        speed: 1.2,
                        minimumValue: 0.2,
                        sync: false
                    }
                }
            }
        })
    });
});
