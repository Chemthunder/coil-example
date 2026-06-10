enablePrint()

namespace Example { /// core
    export const PROJECT_ID = "coil-example";

    export const MAIN = new Game(
        PROJECT_ID,
        {
            author: "Chemthunder",
            version: 1.0,
            license: "ARR",
            desc: "An example of the Coil extension."
        }
    );

    export const CONFIG = new Config();
    CONFIG.writeEntries(
        [
            Property.of("Test", true)
        ]
    );
    CONFIG.sync();

    if (CONFIG.fetch("Test")) {
        print("hello world!");
    }

    export const entries = Entries.create();
}

namespace Example.Pipelines {
    export const depot = new PipelineDepo();

    export class Main implements Pipeline {
        public constructor() { }

        /// Packets
        private readonly Game: Payload = new Payload();

        /// Other Data
        public static HandledPlayer: Sprite = null;
        public static PlayerImage: Image = createImage(
            16,
            16,
            game.Color.Yellow
        );

        /// Construction
        public assemble() {
            this.Game.attach(() => { /// Primary
                const Player = entries.sprite(
                    "Player",
                    Main.PlayerImage,
                    SpriteKind.Player
                );

                Main.HandledPlayer = Player;

                controller.moveSprite(
                    Player,
                    150,
                    150
                );

                applyFlags(Player,
                    [
                        SpriteFlag.StayInScreen
                    ]
                );
            });
            this.Game.attach(() => { /// Secondary
                controller.A.onEvent(ControllerButtonEvent.Pressed, () => {
                    print("Hi!", randint(1, 15));
                });
            });
        }

        public getPayloads(): Payload[] {
            return [
                this.Game
            ];
        }
    }

    depot.load(
        [
            new Main()
        ]
    );

    depot.bootstrap();
    print(depot.getPipelines().length);
}