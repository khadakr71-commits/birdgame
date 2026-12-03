import tkinter as tk
import random

WIDTH, HEIGHT = 800, 500
GAME_SECONDS = 30

class BirdShooter:
    def __init__(self, root):
        self.root = root
        self.root.title("Bird Shooter")
        self.root.resizable(False, False)
        self.score = 0
        self.time_left = GAME_SECONDS
        self.birds = []
        self.running = True

        self.hud = tk.Label(root, text="", font=("Arial", 16, "bold"))
        self.hud.pack(pady=6)
        self.canvas = tk.Canvas(root, width=WIDTH, height=HEIGHT, bg="#8ed6ff", highlightthickness=0)
        self.canvas.pack()
        self.canvas.bind("<Button-1>", self.shoot)

        self.draw_scene()
        self.spawn_bird()
        self.update_clock()
        self.move_birds()

    def draw_scene(self):
        self.canvas.create_rectangle(0, 390, WIDTH, HEIGHT, fill="#6fc36a", outline="")
        self.canvas.create_oval(40, 330, 260, 470, fill="#54ad59", outline="")
        self.canvas.create_oval(500, 320, 820, 480, fill="#54ad59", outline="")
        self.canvas.create_text(400, 25, text="Click the birds to score!", font=("Arial", 18, "bold"), fill="#17415c")

    def spawn_bird(self):
        if not self.running:
            return
        y = random.randint(90, 330)
        x = random.randint(30, 180)
        bird = self.canvas.create_oval(x, y, x + 48, y + 30, fill=random.choice(
            ["#e84a5f", "#6c5ce7", "#f39c12", "#2d98da"]), outline="#263238", width=2)
        wing = self.canvas.create_oval(x + 12, y - 10, x + 34, y + 20, fill="#fff1c1", outline="#263238")
        eye = self.canvas.create_oval(x + 35, y + 7, x + 40, y + 12, fill="black", outline="")
        beak = self.canvas.create_polygon(x + 47, y + 12, x + 58, y + 17, x + 47, y + 21, fill="#ffb142", outline="")
        self.birds.append({"parts": [bird, wing, eye, beak], "speed": random.randint(3, 7)})
        self.root.after(random.randint(900, 1500), self.spawn_bird)

    def shoot(self, event):
        if not self.running:
            return
        hit = None
        for bird in reversed(self.birds):
            for part in bird["parts"]:
                x1, y1, x2, y2 = self.canvas.bbox(part)
                if x1 <= event.x <= x2 and y1 <= event.y <= y2:
                    hit = bird
                    break
            if hit:
                break
        if hit:
            for part in hit["parts"]:
                self.canvas.delete(part)
            self.birds.remove(hit)
            self.score += 1
            self.update_hud()

    def move_birds(self):
        if not self.running:
            return
        for bird in self.birds[:]:
            for part in bird["parts"]:
                self.canvas.move(part, bird["speed"], 0)
            if self.canvas.bbox(bird["parts"][0])[0] > WIDTH:
                for part in bird["parts"]:
                    self.canvas.delete(part)
                self.birds.remove(bird)
        self.root.after(30, self.move_birds)

    def update_clock(self):
        self.update_hud()
        if self.time_left <= 0:
            self.finish()
            return
        self.time_left -= 1
        self.root.after(1000, self.update_clock)

    def update_hud(self):
        self.hud.config(text=f"Score: {self.score}     Time: {self.time_left}s")

    def finish(self):
        self.running = False
        self.canvas.create_rectangle(180, 170, 620, 310, fill="white", outline="#17415c", width=3)
        self.canvas.create_text(400, 215, text="Time's up!", font=("Arial", 30, "bold"), fill="#17415c")
        self.canvas.create_text(400, 260, text=f"Your score: {self.score}  |  Press R to play again",
                                font=("Arial", 16), fill="#17415c")
        self.root.bind("r", self.restart)
        self.root.bind("R", self.restart)

    def restart(self, _event=None):
        self.root.destroy()
        new_root = tk.Tk()
        BirdShooter(new_root)
        new_root.mainloop()

if __name__ == "__main__":
    window = tk.Tk()
    BirdShooter(window)
    window.mainloop()
