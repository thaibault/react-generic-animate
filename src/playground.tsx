// #!/usr/bin/env babel-node
// -*- coding: utf-8 -*-
/** @module react-input-material */
'use strict'
/* !
    region header
    [Project page](https://tsickert.com/react-generic-animate)

    Copyright Torben Sickert (info["~at~"]tsickert.com) 16.12.2012

    License
    -------

    This library written by Torben Sickert stands under a creative commons
    naming 4.0 international license.
    See https://creativecommons.org/licenses/by/4.0/deed.de
    endregion
*/
// region imports
import {timeout} from 'clientnode'
import {useEffect, useState} from 'react'
import {createRoot} from 'react-dom/client'

import {GenericAnimate} from '.'
// endregion
/**
 * Playground application toggling two animated texts every two seconds.
 * @returns React element.
 */
const Application = () => {
    const [fadeState, setFadeState] = useState(false)

    useEffect((): (() => void) => timeout(
        () => {
            setFadeState((value: boolean) => !value)
        },
        2 * 1000
    ).clear)

    return <div>
        <GenericAnimate in={fadeState} timeout={2000}>Fade it!</GenericAnimate>

        <br/>

        <GenericAnimate children="Fade it!" in={!fadeState} timeout={2000}/>
    </div>
}

window.onload = () => {
    const containerElement = document.createElement('div')
    document.body.appendChild(containerElement)
    createRoot(containerElement).render(<Application/>)
}
