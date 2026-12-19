class EmailNotice:
    def send(self):
        return 'Email notification'

class AppNotice:
    def send(self):
        return 'App notification'

def notify(channel):
    print(channel.send())

for channel in [EmailNotice(), AppNotice()]:
    notify(channel)
print(len('Python'), len([1, 2, 3]))
