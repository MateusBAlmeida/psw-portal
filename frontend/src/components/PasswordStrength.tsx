interface Props{
    password:string;
}

export default function PasswordStrength({

    password

}:Props){

    const rules = {

        length: password.length >= 6,

        lower: /[a-z]/.test(password),

        number: /\d/.test(password),

        special: /[^A-Za-z0-9]/.test(password)

    }

    const score =
        Object.values(rules)
        .filter(Boolean)
        .length;

    const percentage =
        score*25;

    const colors = [

        "bg-red-500",

        "bg-orange-500",

        "bg-yellow-500",

        "bg-lime-500",

        "bg-green-600"

    ];

    return(

        <div className="space-y-3">

            <div
                className="h-2 rounded bg-slate-200 overflow-hidden"
            >

                <div

                    style={{
                        width:`${percentage}%`
                    }}

                    className={`h-full transition-all ${
                        colors[
                            Math.max(score-1,0)
                        ]
                    }`}

                />

            </div>

            <div
                className="text-sm space-y-1"
            >

                <Rule
                    ok={rules.length}
                    text="6 caracteres"
                />

                <Rule
                    ok={rules.lower}
                    text="Minúscula"
                />

                <Rule
                    ok={rules.number}
                    text="Número"
                />

                <Rule
                    ok={rules.special}
                    text="Especial"
                />

            </div>

        </div>

    )

}

function Rule({

    ok,

    text

}:{

    ok:boolean;

    text:string;

}){

    return(

        <div
            className={`flex items-center gap-2 ${
                ok
                ? "text-green-600"
                : "text-slate-400"
            }`}
        >

            {ok ? "✓" : "○"}

            {text}

        </div>

    )

}