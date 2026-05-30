import random

def play_game():
    print("====================================")
    print("🎉 1から100までの数字当てゲーム 🎉")
    print("====================================")
    
    # コンピューターがランダムに1つの数字を選ぶ
    secret_number = random.randint(1, 100)
    attempts = 0
    
    while True:
        try:
            # プレイヤーに入力を促す
            guess = int(input("1から100の間で、数字を予想して入力してください: "))
            attempts += 1
            
            # 入力された数字を判定する
            if guess < secret_number:
                print("❌ もっと【大きい】数字です！")
            elif guess > secret_number:
                print("❌ もっと【小さい】数字です！")
            else:
                print(f"\n✨ おめでとうございます！ {attempts}回目で正解しました！ ✨")
                break
        except ValueError:
            print("⚠️ 有効な数字を入力してください。")

# ゲームを開始
if __name__ == "__main__":
    play_game()
