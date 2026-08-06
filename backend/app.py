from flask import Flask, jsonify, request
from flask_cors import CORS
import random

app = Flask(__name__)
CORS(app)

@app.route("/")
def home():
    return {
        "message": "Khon's Blackjack Game is running!",
        "status": "success"
    }

# Card values
suits = ['Hearts', 'Diamonds', 'Clubs', 'Spades']
ranks = [
    ('2', 2), ('3', 3), ('4', 4), ('5', 5), ('6', 6),
    ('7', 7), ('8', 8), ('9', 9), ('10', 10),
    ('J', 10), ('Q', 10), ('K', 10), ('A', 11)
]

deck = []
player_hand = []
dealer_hand = []
game_over = False
reveal_dealer = False  # New flag to control dealer's hidden card

def create_deck():
    return [(rank, suit, value) for rank, value in ranks for suit in suits]

def deal_card(hand):
    card = deck.pop()
    hand.append(card)

def calculate_score(hand):
    score = sum(card[2] for card in hand)
    aces = sum(1 for card in hand if card[0] == 'A')
    while score > 21 and aces:
        score -= 10
        aces -= 1
    return score

def serialize_hand(hand, hide_second=False):
    """Convert cards to readable strings, optionally hide dealer's second card."""
    if hide_second and len(hand) > 1:
        visible_card = f"{hand[0][0]} of {hand[0][1]}"
        return [visible_card, "Hidden"]
    return [f"{rank} of {suit}" for rank, suit, _ in hand]

@app.route("/start", methods=["POST"])
def start_game():
    global deck, player_hand, dealer_hand, game_over, reveal_dealer
    deck = create_deck()
    random.shuffle(deck)
    player_hand = []
    dealer_hand = []
    game_over = False
    reveal_dealer = False

    # Initial deal
    deal_card(player_hand)
    deal_card(dealer_hand)
    deal_card(player_hand)
    deal_card(dealer_hand)

    return jsonify({
        "player": serialize_hand(player_hand),
        "dealer": serialize_hand(dealer_hand, hide_second=True),
        "player_score": calculate_score(player_hand),
        "dealer_score": "??"
    })

@app.route("/hit", methods=["POST"])
def hit():
    global game_over, reveal_dealer
    if not game_over:
        deal_card(player_hand)
        if calculate_score(player_hand) > 21:
            game_over = True
            reveal_dealer = True
    return jsonify(game_state())

@app.route("/stand", methods=["POST"])
def stand():
    global game_over, reveal_dealer
    reveal_dealer = True
    while calculate_score(dealer_hand) < 17:
        deal_card(dealer_hand)
    game_over = True
    return jsonify(game_state())

def game_state():
    dealer_score_display = (
        calculate_score(dealer_hand) if reveal_dealer else "??"
    )
    return {
        "player": serialize_hand(player_hand),
        "dealer": serialize_hand(dealer_hand, hide_second = not reveal_dealer),
        "player_score": calculate_score(player_hand),
        "dealer_score": dealer_score_display,
        "game_over": game_over,
        "winner": check_winner() if game_over else None
    }

def check_winner():
    player_score = calculate_score(player_hand)
    dealer_score = calculate_score(dealer_hand)
    if player_score > 21:
        return "Dealer wins! You busted."
    elif dealer_score > 21:
        return "You win! Dealer busted."
    elif player_score > dealer_score:
        return "You win!"
    elif dealer_score > player_score:
        return "Dealer wins!"
    else:
        return "It's a tie!"

if __name__ == "__main__":
    app.run(debug=True)
