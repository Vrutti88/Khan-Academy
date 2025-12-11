function Page() {
    return (
        <div className="flex items-center justify-center">
            <div>
                <img src="https://cdn.kastatic.org/images/lohp/hero_student_collage_IN_2x.png" alt="" className="h-105" />
            </div>
            <div className="justify-left text-left ml-10">
                <div className=" mb-5">
                    <h3>For every student,</h3>
                    <h3>every classroom.</h3>
                    <h3>Real results.</h3>
                </div>
                <p className=" mb-6">We’re a nonprofit with the mission to provide a free, world-class education for anyone, anywhere.</p>
                <div className="flex gap-3">
                    <button className="w-50 h-10">Learners</button>
                    <button className="w-50 h-10">Teachers</button>
                    <button className="w-50 h-10">Parents</button>
                </div>
            </div>
        </div>
    )
}
export default Page