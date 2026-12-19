from threading import Thread, Lock

completed = 0
lock = Lock()

def worker():
    global completed
    for _ in range(1000):
        with lock:
            completed += 1

threads = [Thread(target=worker) for _ in range(3)]
for thread in threads:
    thread.start()
for thread in threads:
    thread.join()
print(completed)
