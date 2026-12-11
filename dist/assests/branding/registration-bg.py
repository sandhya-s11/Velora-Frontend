"""
VELORA Premium Luxury Corporate Gifting Registration Page Background
Generates a sophisticated, editorial-style background image with gift boxes,
elegant styling, and a clean right side for the registration form.
"""

from PIL import Image, ImageDraw, ImageFilter, ImageEnhance
import math
import random

# Set random seed for consistency
random.seed(42)

# Image dimensions (16:9 aspect ratio, high quality)
WIDTH = 1920
HEIGHT = 1080

# Create base image with warm gradient
img = Image.new('RGB', (WIDTH, HEIGHT), color=(247, 243, 236))  # Warm ivory
draw = ImageDraw.Draw(img, 'RGBA')

# Create sophisticated gradient background
for y in range(HEIGHT):
    # Gradient from warm ivory to soft champagne
    ratio = y / HEIGHT
    r = int(247 - (247 - 243) * ratio)
    g = int(243 - (243 - 235) * ratio)
    b = int(236 - (236 - 220) * ratio)
    draw.line([(0, y), (WIDTH, y)], fill=(r, g, b, 255))

# Add subtle radial gradient overlay on left side
overlay = Image.new('RGBA', (WIDTH, HEIGHT), (0, 0, 0, 0))
overlay_draw = ImageDraw.Draw(overlay)

# Radial light gradient on left side
center_x, center_y = WIDTH * 0.25, HEIGHT * 0.5
max_radius = WIDTH * 0.6

for i in range(int(max_radius), 0, -5):
    alpha = int(20 * (1 - i / max_radius))
    overlay_draw.ellipse(
        [(center_x - i, center_y - i), (center_x + i, center_y + i)],
        fill=(255, 245, 230, alpha)
    )

img = Image.alpha_composite(img.convert('RGBA'), overlay).convert('RGB')
draw = ImageDraw.Draw(img, 'RGBA')

# Define color palette
IVORY = (247, 243, 236)
CHAMPAGNE = (229, 214, 195)
BLUSH = (219, 169, 180)
BURGUNDY = (113, 59, 69)
DEEP_BURGUNDY = (89, 65, 47)
GOLD = (215, 189, 147)
MUTED_BROWN = (128, 96, 71)
SHADOW = (37, 34, 31)

def draw_box(draw, x, y, width, height, rotation, color, shadow_offset=15):
    """Draw a gift box with shadow and ribbon"""
    # Shadow
    shadow_points = [
        (x - width/2 + shadow_offset, y - height/2 + shadow_offset),
        (x + width/2 + shadow_offset, y - height/2 + shadow_offset),
        (x + width/2 + shadow_offset, y + height/2 + shadow_offset),
        (x - width/2 + shadow_offset, y + height/2 + shadow_offset),
    ]
    draw.polygon(shadow_points, fill=(37, 34, 31, 25))
    
    # Box body
    box_points = [
        (x - width/2, y - height/2),
        (x + width/2, y - height/2),
        (x + width/2, y + height/2),
        (x - width/2, y + height/2),
    ]
    draw.polygon(box_points, fill=color, outline=(MUTED_BROWN[0], MUTED_BROWN[1], MUTED_BROWN[2], 80))
    
    # Highlight on top
    highlight_points = [
        (x - width/2 + 5, y - height/2 + 5),
        (x + width/2 - 5, y - height/2 + 5),
        (x + width/2 - 10, y - height/2 + 20),
        (x - width/2 + 10, y - height/2 + 20),
    ]
    draw.polygon(highlight_points, fill=(255, 255, 255, 40))

def draw_ribbon_bow(draw, x, y, size, color):
    """Draw a decorative ribbon bow"""
    # Ribbon loops
    loop_size = size * 0.4
    
    # Left loop
    draw.ellipse(
        [(x - loop_size - size/2, y - loop_size/2), 
         (x - size/2, y + loop_size/2)],
        fill=color, outline=(SHADOW[0], SHADOW[1], SHADOW[2], 100)
    )
    
    # Right loop
    draw.ellipse(
        [(x + size/2, y - loop_size/2), 
         (x + loop_size + size/2, y + loop_size/2)],
        fill=color, outline=(SHADOW[0], SHADOW[1], SHADOW[2], 100)
    )
    
    # Center knot
    knot_size = size * 0.25
    draw.ellipse(
        [(x - knot_size/2, y - knot_size/2),
         (x + knot_size/2, y + knot_size/2)],
        fill=color, outline=(SHADOW[0], SHADOW[1], SHADOW[2], 120)
    )
    
    # Ribbon tails
    draw.polygon(
        [(x - size/4, y + size/3), (x - size/4 - 15, y + size/2 + 20),
         (x - size/4 + 10, y + size/2 + 15)],
        fill=color
    )
    draw.polygon(
        [(x + size/4, y + size/3), (x + size/4 + 15, y + size/2 + 20),
         (x + size/4 - 10, y + size/2 + 15)],
        fill=color
    )

def draw_ribbon_stripe(draw, x, y, width, height, color, stripe_width=8):
    """Draw a ribbon stripe across a box"""
    # Horizontal ribbon
    draw.rectangle(
        [(x - width/2, y - stripe_width/2), (x + width/2, y + stripe_width/2)],
        fill=color, outline=(SHADOW[0], SHADOW[1], SHADOW[2], 60)
    )
    
    # Vertical ribbon
    draw.rectangle(
        [(x - stripe_width/2, y - height/2), (x + stripe_width/2, y + height/2)],
        fill=color, outline=(SHADOW[0], SHADOW[1], SHADOW[2], 60)
    )

def draw_flower(draw, x, y, size, color):
    """Draw a simple decorative flower"""
    petal_size = size * 0.3
    
    # Petals
    for angle in range(0, 360, 60):
        rad = math.radians(angle)
        px = x + math.cos(rad) * size * 0.4
        py = y + math.sin(rad) * size * 0.4
        draw.ellipse(
            [(px - petal_size/2, py - petal_size/2),
             (px + petal_size/2, py + petal_size/2)],
            fill=color, outline=(SHADOW[0], SHADOW[1], SHADOW[2], 40)
        )
    
    # Center
    center_size = size * 0.2
    draw.ellipse(
        [(x - center_size/2, y - center_size/2),
         (x + center_size/2, y + center_size/2)],
        fill=(215, 189, 147), outline=(SHADOW[0], SHADOW[1], SHADOW[2], 60)
    )

# LEFT SIDE: Rich visual composition with gift boxes and decorative elements

# Large premium box (left-center)
draw_box(draw, 280, 400, 200, 240, 0, (240, 220, 200))  # Cream box
draw_ribbon_stripe(draw, 280, 400, 200, 240, BURGUNDY, 12)
draw_ribbon_bow(draw, 280, 320, 60, BURGUNDY)

# Medium champagne box (upper left)
draw_box(draw, 150, 200, 140, 160, 15, (229, 214, 195))  # Champagne
draw_ribbon_stripe(draw, 150, 200, 140, 160, (113, 59, 69), 10)
draw_ribbon_bow(draw, 150, 130, 45, (113, 59, 69))

# Small blush box (lower left)
draw_box(draw, 420, 650, 120, 140, -10, (219, 169, 180))  # Blush
draw_ribbon_stripe(draw, 420, 650, 120, 140, GOLD, 8)
draw_ribbon_bow(draw, 420, 590, 40, GOLD)

# Tall elegant box (far left)
draw_box(draw, 80, 500, 100, 280, 5, (240, 235, 225))  # Off-white
draw_ribbon_stripe(draw, 80, 500, 100, 280, (113, 59, 69), 10)
draw_ribbon_bow(draw, 80, 350, 50, (113, 59, 69))

# Decorative flowers scattered on left
draw_flower(draw, 200, 150, 40, (219, 169, 180))  # Blush flower
draw_flower(draw, 350, 250, 35, (219, 169, 180))  # Blush flower
draw_flower(draw, 120, 700, 38, (215, 189, 147))  # Gold flower
draw_flower(draw, 380, 550, 32, (215, 189, 147))  # Gold flower

# Add subtle fabric texture elements (ribbons flowing)
ribbon_points = [(50, 300), (150, 280), (200, 350), (180, 420)]
for i in range(len(ribbon_points) - 1):
    x1, y1 = ribbon_points[i]
    x2, y2 = ribbon_points[i + 1]
    draw.line([(x1, y1), (x2, y2)], fill=(113, 59, 69, 120), width=6)

# Flowing ribbon on right side of left composition
ribbon_points2 = [(400, 100), (420, 200), (410, 350), (430, 500), (420, 700)]
for i in range(len(ribbon_points2) - 1):
    x1, y1 = ribbon_points2[i]
    x2, y2 = ribbon_points2[i + 1]
    draw.line([(x1, y1), (x2, y2)], fill=(215, 189, 147, 100), width=5)

# RIGHT SIDE: Clean, softly illuminated, uncluttered for registration form

# Subtle gradient vignette on right side
for x in range(WIDTH // 2, WIDTH):
    for y in range(HEIGHT):
        ratio_x = (x - WIDTH // 2) / (WIDTH // 2)
        ratio_y = abs(y - HEIGHT // 2) / (HEIGHT // 2)
        
        # Subtle darkening towards edges
        alpha = int(15 * (ratio_x * 0.5 + ratio_y * 0.3))
        draw.point((x, y), fill=(37, 34, 31, alpha))

# Add soft light glow on right side
glow = Image.new('RGBA', (WIDTH, HEIGHT), (0, 0, 0, 0))
glow_draw = ImageDraw.Draw(glow)

glow_center_x = WIDTH * 0.75
glow_center_y = HEIGHT * 0.5
glow_radius = WIDTH * 0.35

for i in range(int(glow_radius), 0, -10):
    alpha = int(30 * (1 - i / glow_radius))
    glow_draw.ellipse(
        [(glow_center_x - i, glow_center_y - i),
         (glow_center_x + i, glow_center_y + i)],
        fill=(255, 250, 245, alpha)
    )

img = Image.alpha_composite(img.convert('RGBA'), glow).convert('RGB')

# Add subtle depth of field blur effect on left side
left_section = img.crop((0, 0, WIDTH // 2, HEIGHT))
left_section = left_section.filter(ImageFilter.GaussianBlur(radius=0.8))
img.paste(left_section, (0, 0))

# Enhance contrast and warmth
enhancer = ImageEnhance.Color(img)
img = enhancer.enhance(1.05)

enhancer = ImageEnhance.Brightness(img)
img = enhancer.enhance(1.02)

# Add subtle noise for premium texture
noise_img = Image.new('RGB', (WIDTH, HEIGHT))
noise_pixels = noise_img.load()

for y in range(HEIGHT):
    for x in range(WIDTH):
        noise = random.randint(-3, 3)
        noise_pixels[x, y] = (noise, noise, noise)

noise_img = noise_img.filter(ImageFilter.GaussianBlur(radius=1))
img = Image.blend(img, noise_img, 0.02)

# Save the image
img.save('d:\\Velora\\frontend\\public\\assests\\branding\\registration-bg.jpg', 'JPEG', quality=95)
print("Premium registration background image created successfully!")
print(f"  Dimensions: {WIDTH}x{HEIGHT} (16:9)")
print(f"  Location: d:\\Velora\\frontend\\public\\assests\\branding\\registration-bg.jpg")
